# Database Setup

## MySQL Database Schema

This folder contains the SQL schema for the Task Management System database.

## Setup Instructions

### 1. Create the Database

Option A: Using MySQL Command Line
```bash
mysql -u root -p < init.sql
```

Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Open a new SQL tab
3. Copy and paste contents of `init.sql`
4. Execute the script

### 2. Update Backend Configuration

Edit `.env` file in the backend folder with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=task_management
```

### 3. Verify Connection

Run the backend server to verify the database connection:
```bash
cd backend
npm install
npm run dev
```

## Database Schema

### Users Table
- Stores user account information
- Fields: id, email, password, name, timestamps

### Tasks Table
- Stores task information for each user
- Fields: id, user_id, title, description, status, priority, deadline, task_order
- Indexed by user_id and status for optimal query performance

## Features
- Automatic timestamps for created_at and updated_at
- Foreign key constraint to ensure data integrity
- Cascade delete when user is removed
- Support for task priorities (low, medium, high)
- Support for task status (pending, completed)
