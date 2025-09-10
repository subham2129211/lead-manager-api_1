# 🚀 Lead Manager API

A comprehensive, production-ready REST API built with **Node.js**, **Express**, **TypeScript**, **MySQL**, and **JWT Authentication** for managing leads with full CRUD operations, CSV upload functionality, and Swagger documentation.

## ✨ Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 📊 **Full CRUD Operations** - Create, Read, Update, Delete leads
- 📁 **CSV Upload** - Bulk import leads with validation
- 🔍 **Advanced Filtering** - Search and filter leads by status, company, etc.
- 📄 **Pagination** - Efficient data loading with pagination
- 📚 **Swagger Documentation** - Interactive API documentation
- 🛡️ **Security** - Rate limiting, input validation, and data sanitization
- 🏥 **Health Monitoring** - Health check endpoints
- 🎯 **Production Ready** - Error handling, logging, and environment configuration

## 🛠️ Tech Stack

- **Backend**: Node.js + Express + TypeScript
- **Database**: MySQL with connection pooling
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi for input validation
- **File Upload**: Multer for CSV processing
- **Documentation**: Swagger UI
- **Security**: Helmet, CORS, Rate Limiting
- **Password Hashing**: bcryptjs

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Clone and Install

```bash
git clone https://github.com/subham2129211/lead-manager-api.git
cd lead-manager-api
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=leads_db

# JWT Configuration
JWT_SECRET=
JWT_EXPIRES_IN=24h

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Database Setup

Run the database setup script:

```bash
mysql -u root -p < database/setup.sql
```

Or manually create the database and tables:

```sql
CREATE DATABASE leads_db;
USE leads_db;
-- Then run the SQL commands from database/setup.sql
```

### 4. Start the Server

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

The server will start at `http://localhost:5000`

## 📚 API Documentation

### Interactive Documentation
Visit `http://localhost:5000/api-docs` for the complete Swagger UI documentation.

### Health Check
- **GET** `/health` - Server health status

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Lead Management Endpoints

All lead endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

#### Get All Leads (with pagination and filtering)
```http
GET /api/leads?page=1&limit=10&search=john&status=new
```

#### Get Lead by ID
```http
GET /api/leads/1
```

#### Create Lead
```http
POST /api/leads
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "company": "Acme Corp",
  "status": "new",
  "source": "website",
  "notes": "Interested in premium package"
}
```

#### Update Lead
```http
PUT /api/leads/1
Content-Type: application/json

{
  "status": "contacted",
  "notes": "Follow up completed"
}
```

#### Delete Lead
```http
DELETE /api/leads/1
```

#### Upload CSV
```http
POST /api/leads/upload
Content-Type: multipart/form-data

file: <csv-file>
```

**CSV Format:**
```csv
name,email,phone,company,status,source,notes
John Doe,john@example.com,1234567890,Acme Corp,new,website,Interested in premium
Jane Smith,jane@example.com,0987654321,Tech Inc,contacted,referral,Follow up needed
```

## 🏗️ Project Structure

```
lead-manager-api/
├── src/
│   ├── config/
│   │   ├── db.ts              # Database configuration
│   │   └── swagger.ts         # Swagger documentation config
│   ├── controllers/
│   │   ├── auth.controller.ts # Authentication logic
│   │   └── lead.controller.ts # Lead management logic
│   ├── middlewares/
│   │   ├── auth.ts            # JWT authentication middleware
│   │   ├── upload.ts          # File upload middleware
│   │   └── validateLead.ts    # Input validation middleware
│   ├── models/
│   │   └── user.model.ts      # User data model
│   ├── routes/
│   │   ├── auth.routes.ts     # Authentication routes
│   │   └── lead.routes.ts     # Lead management routes
│   ├── utils/
│   │   └── logger.ts          # Logging utility
│   └── index.ts               # Application entry point
├── database/
│   └── setup.sql              # Database schema and sample data
├── sample-data/
│   └── sample-leads.csv       # Sample CSV for testing
├── uploads/                   # Temporary file storage
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript to JavaScript
npm start        # Start production server
```

### Testing with Postman

1. Import the API collection (if available)
2. Start with registration/login to get JWT token
3. Use the token in Authorization header for protected routes
4. Test CSV upload with the sample file in `sample-data/`

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `DB_HOST` | Database host | `localhost` |
| `DB_USER` | Database user | `root` |
| `DB_PASSWORD` | Database password | - |
| `DB_NAME` | Database name | `leads_db` |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_EXPIRES_IN` | Token expiration | `24h` |

## 🚀 Deployment

### Production Checklist

1. ✅ Set `NODE_ENV=production`
2. ✅ Use strong JWT secret
3. ✅ Configure production database
4. ✅ Set up proper logging
5. ✅ Configure rate limiting
6. ✅ Set up monitoring and health checks

### Docker Deployment (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 5000
CMD ["npm", "start"]
```

## 📊 Performance Features

- **Connection Pooling**: Efficient database connections
- **Rate Limiting**: Prevents abuse and ensures fair usage
- **Input Validation**: Prevents invalid data and security issues
- **Pagination**: Handles large datasets efficiently
- **Indexed Queries**: Optimized database performance

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt for password security
- **Input Sanitization**: Prevents injection attacks
- **Rate Limiting**: Prevents brute force attacks
- **CORS Configuration**: Controlled cross-origin requests
- **Helmet**: Security headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ by Subham Pratik Das

---

**Ready to manage leads like a pro?** 🚀 Start the server and visit `/api-docs` to explore the interactive documentation!