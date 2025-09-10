"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerUi = exports.specs = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
exports.swaggerUi = swagger_ui_express_1.default;
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Lead Manager API',
            version: '1.0.0',
            description: 'A comprehensive REST API for managing leads with authentication, CRUD operations, and CSV upload functionality',
            contact: {
                name: 'API Support',
                email: 'support@leadmanager.com',
            },
        },
        servers: [
            {
                url: process.env.NODE_ENV === 'production'
                    ? 'https://your-production-url.com'
                    : `http://localhost:${process.env.PORT || 5000}`,
                description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    required: ['username', 'email', 'password'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'Auto-generated user ID',
                        },
                        username: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 30,
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                        },
                        password: {
                            type: 'string',
                            minLength: 6,
                        },
                        created_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                Lead: {
                    type: 'object',
                    required: ['name', 'email', 'phone'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'Auto-generated lead ID',
                        },
                        name: {
                            type: 'string',
                            minLength: 2,
                            maxLength: 100,
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                        },
                        phone: {
                            type: 'string',
                            pattern: '^[0-9]{10}$',
                        },
                        company: {
                            type: 'string',
                            maxLength: 100,
                        },
                        status: {
                            type: 'string',
                            enum: ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost'],
                            default: 'new',
                        },
                        source: {
                            type: 'string',
                            maxLength: 50,
                        },
                        notes: {
                            type: 'string',
                            maxLength: 500,
                        },
                        created_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                        updated_at: {
                            type: 'string',
                            format: 'date-time',
                        },
                        user_id: {
                            type: 'integer',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                        },
                    },
                },
                Success: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: 'Authentication',
                description: 'User authentication endpoints',
            },
            {
                name: 'Leads',
                description: 'Lead management endpoints',
            },
        ],
    },
    apis: ['./src/routes/*.ts'], // paths to files containing OpenAPI definitions
};
const specs = (0, swagger_jsdoc_1.default)(options);
exports.specs = specs;
