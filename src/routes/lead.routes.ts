import express from 'express';
import { getLeads, createLead } from '../controllers/lead.controller';
import { validateLead } from '../middlewares/validateLead';

const router = express.Router();

router.get('/', getLeads);
router.post('/', validateLead, createLead);

export default router;
