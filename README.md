# 🧾 Lead Manager API

A simple RESTful API built with **Node.js**, **Express**, **TypeScript**, and **MySQL** to manage lead entries.

---

## ⚙️ Tech Stack

- Node.js + Express
- TypeScript
- MySQL
- Postman (for testing)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/lead-manager-api.git
cd lead-manager-api

2. Install Dependencies

npm install

3. Environment Variables
Create a .env file in the root:

PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=leads_db

4. Setup MySQL

Login to MySQL and run:

CREATE DATABASE leads_db;

USE leads_db;

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(15)
);

5. Start the Development Server

npm run dev
Server will run at http://localhost:3001

📮 API Endpoints

➕ POST /api/leads
Request Body (JSON):

{
  "name": "Subham Pratik",
  "email": "sp@example.com",
  "phone": "1234567890"
}

Response:

{
  "message": "Lead created",
  "result": {
    "affectedRows": 1,
    "insertId": 1,
    ...
  }
}

📥 GET /api/leads
Returns all leads in the database.

Example Response:

[
  {
    "id": 1,
    "name": "Subham Pratik",
    "email": "sp@example.com",
    "phone": "1234567890"
  }
]

🧪 Testing the API (Postman)
Open Postman Desktop App.

Create a new request:

For GET: http://localhost:3001/api/leads

For POST: Use same URL with POST method and JSON body

If Postman gives "Cloud Agent" error, switch to Desktop Agent.

📁 Project Structure

lead-manager-api/
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── db.ts
│   └── index.ts
├── .env
├── package.json
├── tsconfig.json
└── README.md

👨‍💻 Author
Built by Subham Pratik

📜 License
MIT License