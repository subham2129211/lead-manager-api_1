"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadCSV = exports.deleteLead = exports.updateLead = exports.createLead = exports.getLeadById = exports.getLeads = void 0;
const db_1 = require("../config/db");
const csv_parser_1 = __importDefault(require("csv-parser"));
const fs_1 = __importDefault(require("fs"));
const getLeads = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { page = 1, limit = 10, search, status } = req.query;
        const offset = (Number(page) - 1) * Number(limit);
        let query = 'SELECT * FROM leads WHERE user_id = ?';
        const params = [req.user.id];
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
        const [rows] = yield db_1.db.query(query, params);
        // Get total count for pagination
        let countQuery = 'SELECT COUNT(*) as total FROM leads WHERE user_id = ?';
        const countParams = [req.user.id];
        if (search) {
            countQuery += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ?)';
            const searchTerm = `%${search}%`;
            countParams.push(searchTerm, searchTerm, searchTerm);
        }
        if (status) {
            countQuery += ' AND status = ?';
            countParams.push(status);
        }
        const [countResult] = yield db_1.db.query(countQuery, countParams);
        const total = countResult[0].total;
        res.json({
            leads: rows,
            pagination: {
                page: Number(page),
                limit: Number(limit),
                total,
                pages: Math.ceil(total / Number(limit)),
            },
        });
    }
    catch (err) {
        console.error('Error fetching leads:', err);
        res.status(500).json({ message: 'Error fetching leads' });
    }
});
exports.getLeads = getLeads;
const getLeadById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const [rows] = yield db_1.db.query('SELECT * FROM leads WHERE id = ? AND user_id = ?', [id, req.user.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Lead not found' });
        }
        res.json(rows[0]);
    }
    catch (err) {
        console.error('Error fetching lead:', err);
        res.status(500).json({ message: 'Error fetching lead' });
    }
});
exports.getLeadById = getLeadById;
const createLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email, phone, company, status, source, notes } = req.body;
    try {
        const [result] = yield db_1.db.query('INSERT INTO leads (name, email, phone, company, status, source, notes, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [name, email, phone, company || null, status || 'new', source || null, notes || null, req.user.id]);
        const [newLead] = yield db_1.db.query('SELECT * FROM leads WHERE id = ?', [result.insertId]);
        res.status(201).json({ message: 'Lead created successfully', lead: newLead[0] });
    }
    catch (err) {
        console.error('Error creating lead:', err);
        res.status(500).json({ message: 'Error creating lead' });
    }
});
exports.createLead = createLead;
const updateLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { name, email, phone, company, status, source, notes } = req.body;
        // Check if lead exists and belongs to user
        const [existingLead] = yield db_1.db.query('SELECT * FROM leads WHERE id = ? AND user_id = ?', [id, req.user.id]);
        if (existingLead.length === 0) {
            return res.status(404).json({ message: 'Lead not found' });
        }
        const [result] = yield db_1.db.query('UPDATE leads SET name = ?, email = ?, phone = ?, company = ?, status = ?, source = ?, notes = ?, updated_at = NOW() WHERE id = ? AND user_id = ?', [name, email, phone, company, status, source, notes, id, req.user.id]);
        const [updatedLead] = yield db_1.db.query('SELECT * FROM leads WHERE id = ?', [id]);
        res.json({ message: 'Lead updated successfully', lead: updatedLead[0] });
    }
    catch (err) {
        console.error('Error updating lead:', err);
        res.status(500).json({ message: 'Error updating lead' });
    }
});
exports.updateLead = updateLead;
const deleteLead = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        // Check if lead exists and belongs to user
        const [existingLead] = yield db_1.db.query('SELECT * FROM leads WHERE id = ? AND user_id = ?', [id, req.user.id]);
        if (existingLead.length === 0) {
            return res.status(404).json({ message: 'Lead not found' });
        }
        yield db_1.db.query('DELETE FROM leads WHERE id = ? AND user_id = ?', [id, req.user.id]);
        res.json({ message: 'Lead deleted successfully' });
    }
    catch (err) {
        console.error('Error deleting lead:', err);
        res.status(500).json({ message: 'Error deleting lead' });
    }
});
exports.deleteLead = deleteLead;
const uploadCSV = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No CSV file uploaded' });
        }
        const filePath = req.file.path;
        const leads = [];
        const errors = [];
        // Parse CSV file
        fs_1.default.createReadStream(filePath)
            .pipe((0, csv_parser_1.default)())
            .on('data', (row) => {
            var _a, _b, _c, _d;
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
                company: ((_a = row.company) === null || _a === void 0 ? void 0 : _a.trim()) || null,
                status: ((_b = row.status) === null || _b === void 0 ? void 0 : _b.trim()) || 'new',
                source: ((_c = row.source) === null || _c === void 0 ? void 0 : _c.trim()) || 'csv_upload',
                notes: ((_d = row.notes) === null || _d === void 0 ? void 0 : _d.trim()) || null,
                user_id: req.user.id,
            });
        })
            .on('end', () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                // Delete the uploaded file
                fs_1.default.unlinkSync(filePath);
                if (leads.length === 0) {
                    return res.status(400).json({
                        message: 'No valid leads found in CSV file',
                        errors
                    });
                }
                // Insert leads into database
                const insertPromises = leads.map(lead => db_1.db.query('INSERT INTO leads (name, email, phone, company, status, source, notes, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [lead.name, lead.email, lead.phone, lead.company, lead.status, lead.source, lead.notes, lead.user_id]));
                yield Promise.all(insertPromises);
                res.json({
                    message: 'CSV uploaded and processed successfully',
                    imported: leads.length,
                    errors: errors.length > 0 ? errors : undefined,
                });
            }
            catch (error) {
                console.error('Error processing CSV:', error);
                res.status(500).json({ message: 'Error processing CSV file' });
            }
        }))
            .on('error', (error) => {
            console.error('CSV parsing error:', error);
            fs_1.default.unlinkSync(filePath);
            res.status(500).json({ message: 'Error parsing CSV file' });
        });
    }
    catch (err) {
        console.error('Error uploading CSV:', err);
        res.status(500).json({ message: 'Error uploading CSV file' });
    }
});
exports.uploadCSV = uploadCSV;
