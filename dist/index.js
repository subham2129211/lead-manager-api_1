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
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const fs_1 = __importDefault(require("fs"));
const lead_routes_1 = __importDefault(require("./routes/lead.routes"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const logger_1 = require("./utils/logger");
const db_1 = require("./config/db");
const swagger_1 = require("./config/swagger");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Create uploads directory if it doesn't exist
const uploadsDir = 'uploads';
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir);
}
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // limit each IP to 100 requests per windowMs
    message: {
        error: 'Too many requests from this IP, please try again later.',
    },
});
// Middleware
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use(limiter);
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Swagger documentation
app.use('/api-docs', swagger_1.swaggerUi.serve, swagger_1.swaggerUi.setup(swagger_1.specs, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Lead Manager API Documentation',
}));
// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    });
});
// API routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/leads', lead_routes_1.default);
// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Lead Manager API',
        version: '1.0.0',
        documentation: '/api-docs',
        health: '/health',
        endpoints: {
            auth: '/api/auth',
            leads: '/api/leads',
        },
    });
});
// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        message: 'Route not found',
        availableRoutes: [
            'GET /',
            'GET /health',
            'GET /api-docs',
            'POST /api/auth/register',
            'POST /api/auth/login',
            'GET /api/leads',
            'POST /api/leads',
            'GET /api/leads/:id',
            'PUT /api/leads/:id',
            'DELETE /api/leads/:id',
            'POST /api/leads/upload',
        ],
    });
});
// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'File too large' });
    }
    if (err.message === 'Only CSV files are allowed!') {
        return res.status(400).json({ message: err.message });
    }
    res.status(500).json(Object.assign({ message: 'Internal server error' }, (process.env.NODE_ENV === 'development' && { error: err.message })));
});
// Start server
app.listen(PORT, () => __awaiter(void 0, void 0, void 0, function* () {
    (0, logger_1.log)(`🚀 Server running on port ${PORT}`);
    (0, logger_1.log)(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
    (0, logger_1.log)(`🏥 Health Check: http://localhost:${PORT}/health`);
    // Test database connection
    yield (0, db_1.testConnection)();
}));
