import { Request, Response } from 'express';
import { db } from '../config/db';
import csv from 'csv-parser';
import fs from 'fs';
import { AuthRequest } from '../middlewares/auth';

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company?: string;
  status?: string;
  source?: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
  user_id: number;
}

export const getLeads = async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    
    let query = 'SELECT * FROM leads WHERE user_id = ?';
    const params: any[] = [req.user!.id];
    
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), offset);
    
    const [rows] = await db.query(query, params);
    
    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) as total FROM leads WHERE user_id = ?';
    const countParams: any[] = [req.user!.id];
    
    if (search) {
      countQuery += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
      const searchTerm = `%${search}%`;
      countParams.push(searchTerm, searchTerm, searchTerm);
    }
    
    if (status) {
      countQuery += ' AND status = ?';
      countParams.push(status);
    }
    
    const [countResult] = await db.query(countQuery, countParams);
    const total = (countResult as any)[0].total;
    
    res.json({
      leads: rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    console.error('Error fetching leads:', err);
    res.status(500).json({ message: 'Error fetching leads' });
  }
};

export const getLeadById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM leads WHERE id = ? AND user_id = ?',
      [id, req.user!.id]
    );
    
    if ((rows as Lead[]).length === 0) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    res.json((rows as Lead[])[0]);
  } catch (err) {
    console.error('Error fetching lead:', err);
    res.status(500).json({ message: 'Error fetching lead' });
  }
};

export const createLead = async (req: AuthRequest, res: Response) => {
  const { name, email, phone, company, status, source, notes } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO leads (name, email, phone, company, status, source, notes, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, email, phone, company || null, status || 'new', source || null, notes || null, req.user!.id]
    );
    
    const [newLead] = await db.query('SELECT * FROM leads WHERE id = ?', [(result as any).insertId]);
    res.status(201).json({ message: 'Lead created successfully', lead: (newLead as Lead[])[0] });
  } catch (err) {
    console.error('Error creating lead:', err);
    res.status(500).json({ message: 'Error creating lead' });
  }
};

export const updateLead = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company, status, source, notes } = req.body;

    // Check if lead exists and belongs to user
    const [existingLead] = await db.query(
      'SELECT * FROM leads WHERE id = ? AND user_id = ?',
      [id, req.user!.id]
    );
    
    if ((existingLead as Lead[]).length === 0) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    const [result] = await db.query(
      'UPDATE leads SET name = ?, email = ?, phone = ?, company = ?, status = ?, source = ?, notes = ?, updated_at = NOW() WHERE id = ? AND user_id = ?',
      [name, email, phone, company, status, source, notes, id, req.user!.id]
    );

    const [updatedLead] = await db.query('SELECT * FROM leads WHERE id = ?', [id]);
    res.json({ message: 'Lead updated successfully', lead: (updatedLead as Lead[])[0] });
  } catch (err) {
    console.error('Error updating lead:', err);
    res.status(500).json({ message: 'Error updating lead' });
  }
};

export const deleteLead = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if lead exists and belongs to user
    const [existingLead] = await db.query(
      'SELECT * FROM leads WHERE id = ? AND user_id = ?',
      [id, req.user!.id]
    );
    
    if ((existingLead as Lead[]).length === 0) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    await db.query('DELETE FROM leads WHERE id = ? AND user_id = ?', [id, req.user!.id]);
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    console.error('Error deleting lead:', err);
    res.status(500).json({ message: 'Error deleting lead' });
  }
};

export const uploadCSV = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No CSV file uploaded' });
    }

    const filePath = req.file.path;
    const leads: any[] = [];
    const errors: string[] = [];

    // Parse CSV file
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        // Validate required fields
        if (!row.name || !row.email || !row.phone) {
          errors.push(`Row missing required fields: ${JSON.stringify(row)}`);
          return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(row.email)) {
          errors.push(`Invalid email format: ${row.email}`);
          return;
        }

        // Validate phone format (10 digits)
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(row.phone)) {
          errors.push(`Invalid phone format: ${row.phone}`);
          return;
        }

        leads.push({
          name: row.name.trim(),
          email: row.email.trim().toLowerCase(),
          phone: row.phone.trim(),
          company: row.company?.trim() || null,
          status: row.status?.trim() || 'new',
          source: row.source?.trim() || 'csv_upload',
          notes: row.notes?.trim() || null,
          user_id: req.user!.id,
        });
      })
      .on('end', async () => {
        try {
          // Delete the uploaded file
          fs.unlinkSync(filePath);

          if (leads.length === 0) {
            return res.status(400).json({ 
              message: 'No valid leads found in CSV file',
              errors 
            });
          }

          // Insert leads into database
          const insertPromises = leads.map(lead => 
            db.query(
              'INSERT INTO leads (name, email, phone, company, status, source, notes, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
              [lead.name, lead.email, lead.phone, lead.company, lead.status, lead.source, lead.notes, lead.user_id]
            )
          );

          await Promise.all(insertPromises);

          res.json({
            message: 'CSV uploaded and processed successfully',
            imported: leads.length,
            errors: errors.length > 0 ? errors : undefined,
          });
        } catch (error) {
          console.error('Error processing CSV:', error);
          res.status(500).json({ message: 'Error processing CSV file' });
        }
      })
      .on('error', (error) => {
        console.error('CSV parsing error:', error);
        fs.unlinkSync(filePath);
        res.status(500).json({ message: 'Error parsing CSV file' });
      });
  } catch (err) {
    console.error('Error uploading CSV:', err);
    res.status(500).json({ message: 'Error uploading CSV file' });
  }
};