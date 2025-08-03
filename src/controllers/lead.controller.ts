import { Request, Response } from 'express';
import { db } from '../config/db';

export const getLeads = async (_req: Request, res: Response) => {
  try {
    const [rows] = await db.query('SELECT * FROM leads');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching leads' });
  }
};

export const createLead = async (req: Request, res: Response) => {
  const { name, email, phone } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO leads (name, email, phone) VALUES (?, ?, ?)',
      [name, email, phone]
    );
    res.status(201).json({ message: 'Lead created', result });
  } catch (err) {
    res.status(500).json({ message: 'Error creating lead' });
  }
};