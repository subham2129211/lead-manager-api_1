-- Lead Manager API Database Setup
-- Run this script to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS leads_db;
USE leads_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    company VARCHAR(100),
    status ENUM('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost') DEFAULT 'new',
    source VARCHAR(50),
    notes TEXT,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
);

-- Insert sample data (optional)
-- Insert a sample user
INSERT IGNORE INTO users (username, email, password) VALUES 
('admin', 'admin@leadmanager.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8.8.8.8');

-- Insert sample leads
INSERT IGNORE INTO leads (name, email, phone, company, status, source, notes, user_id) VALUES 
('John Doe', 'john.doe@example.com', '1234567890', 'Acme Corp', 'new', 'website', 'Interested in our premium package', 1),
('Jane Smith', 'jane.smith@example.com', '0987654321', 'Tech Solutions', 'contacted', 'referral', 'Follow up next week', 1),
('Bob Johnson', 'bob.johnson@example.com', '1122334455', 'Startup Inc', 'qualified', 'cold_call', 'Ready for proposal', 1);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leads_user_status ON leads(user_id, status);
CREATE INDEX IF NOT EXISTS idx_leads_user_created ON leads(user_id, created_at);

-- Show tables
SHOW TABLES;

-- Show sample data
SELECT 'Users:' as Table_Name;
SELECT * FROM users;

SELECT 'Leads:' as Table_Name;
SELECT * FROM leads;
