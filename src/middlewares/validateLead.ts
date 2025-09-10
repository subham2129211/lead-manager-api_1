import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

const createLeadSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
  company: Joi.string().max(100).optional(),
  status: Joi.string().valid('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost').optional(),
  source: Joi.string().max(50).optional(),
  notes: Joi.string().max(500).optional(),
});

const updateLeadSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  company: Joi.string().max(100).optional(),
  status: Joi.string().valid('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost').optional(),
  source: Joi.string().max(50).optional(),
  notes: Joi.string().max(500).optional(),
});

export const validateCreateLead = (req: Request, res: Response, next: NextFunction) => {
  const { error } = createLeadSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};

export const validateUpdateLead = (req: Request, res: Response, next: NextFunction) => {
  const { error } = updateLeadSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};