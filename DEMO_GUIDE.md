# 🎬 Lead Manager API - Live Demo Guide

## 🚀 Quick Start for Demo

### 1. Start the Server
```powershell
cd E:\backend\lead-manager-api
npm run dev
```

### 2. Expose Publicly (for live demo)
```powershell
# In a new terminal window:
ngrok http 5000
# Copy the HTTPS URL (e.g., https://abc123.ngrok.io)
```

### 3. Demo URLs
- **Health Check:** `https://abc123.ngrok.io/health`
- **API Documentation:** `https://abc123.ngrok.io/api-docs`

## 🎯 Demo Flow (5-7 minutes)

### 1. Introduction (30 seconds)
- "This is my Lead Manager API built with Node.js, Express, TypeScript, MySQL, and JWT"
- "It's a production-ready REST API for managing leads with full CRUD operations"

### 2. Show Swagger Documentation (1 minute)
- Open `/api-docs`
- Highlight authentication, leads endpoints
- Show the interactive nature

### 3. Authentication Demo (1 minute)
- POST `/api/auth/register` - Create user
- POST `/api/auth/login` - Get JWT token
- Click "Authorize" - Enter `Bearer <token>`

### 4. CRUD Operations (2 minutes)
- POST `/api/leads` - Create a lead
- GET `/api/leads` - Show pagination (page 1 of 2)
- PUT `/api/leads/{id}` - Update lead status
- DELETE `/api/leads/{id}` - Delete a lead

### 5. CSV Upload Demo (1 minute)
- POST `/api/leads/upload`
- Upload `sample-data/sample-leads.csv`
- Show "imported: 10" response
- GET `/api/leads` - Show all imported leads

### 6. Advanced Features (1 minute)
- GET `/api/leads?page=2&limit=5` - Show page 2
- GET `/api/leads?status=new` - Filter by status
- GET `/api/leads?search=tech` - Search functionality
- GET `/health` - Show server status

### 7. Conclusion (30 seconds)
- "This demonstrates all the features from my resume: JWT authentication, full CRUD operations, CSV bulk upload, Swagger documentation, and production-ready features like pagination, filtering, and security"

## 🔑 Key Features Demonstrated

✅ **JWT Authentication** - Secure token-based auth  
✅ **Full CRUD Operations** - Create, Read, Update, Delete leads  
✅ **CSV Upload** - Bulk import with validation  
✅ **Swagger Documentation** - Interactive API docs  
✅ **Production Ready** - Security, validation, pagination, filtering  
✅ **Advanced Features** - Search, pagination, status filtering  

## 📊 Sample Data

The CSV upload imports 10 sample leads with:
- Different statuses: new, contacted, qualified, proposal, negotiation, closed_won, closed_lost
- Various sources: website, referral, cold_call
- Complete contact information
- Realistic notes and company names

## 🎬 Recording Tips

- Keep the demo under 7 minutes
- Show the code structure briefly
- Highlight production-ready aspects
- Demonstrate real-world usage scenarios
- End with the health check to show monitoring

**Ready for your Loom recording!** 🚀
