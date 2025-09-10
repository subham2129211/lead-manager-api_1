"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUpdateLead = exports.validateCreateLead = void 0;
const joi_1 = __importDefault(require("joi"));
const createLeadSchema = joi_1.default.object({
    name: joi_1.default.string().min(2).max(100).required(),
    email: joi_1.default.string().email().required(),
    phone: joi_1.default.string().pattern(/^[0-9]{10}$/).required(),
    company: joi_1.default.string().max(100).optional(),
    status: joi_1.default.string().valid('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost').optional(),
    source: joi_1.default.string().max(50).optional(),
    notes: joi_1.default.string().max(500).optional(),
});
const updateLeadSchema = joi_1.default.object({
    name: joi_1.default.string().min(2).max(100).optional(),
    email: joi_1.default.string().email().optional(),
    phone: joi_1.default.string().pattern(/^[0-9]{10}$/).optional(),
    company: joi_1.default.string().max(100).optional(),
    status: joi_1.default.string().valid('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost').optional(),
    source: joi_1.default.string().max(50).optional(),
    notes: joi_1.default.string().max(500).optional(),
});
const validateCreateLead = (req, res, next) => {
    const { error } = createLeadSchema.validate(req.body);
    if (error)
        return res.status(400).json({ message: error.details[0].message });
    next();
};
exports.validateCreateLead = validateCreateLead;
const validateUpdateLead = (req, res, next) => {
    const { error } = updateLeadSchema.validate(req.body);
    if (error)
        return res.status(400).json({ message: error.details[0].message });
    next();
};
exports.validateUpdateLead = validateUpdateLead;
