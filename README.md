# Task Management System

A modern, full-stack task management application built with React, Node.js/Express, and MySQL. Features include user authentication, task creation and management, drag-and-drop reordering, and a clean Bootstrap UI.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Installation

1. **Clone/Extract the project**
```bash
cd "Task Management"
```

2. **Setup Database**
   - Execute `database/init.sql` in MySQL:
   ```bash
   mysql -u root -p < database/init.sql
   ```

3. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MySQL credentials
npm run dev
```

4. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
Task Management/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth middleware
│   │   ├── config/         # Database config
│   │   └── server.js       # Entry point
│   ├── package.json
│   └── README.md
├── frontend/                # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── App.js          # Main component
│   ├── package.json
│   └── README.md
├── database/                # SQL schemas
│   ├── init.sql            # Database initialization
│   └── README.md
└── README.md
```

## ✨ Features

### Authentication
- User registration with email validation
- Secure login with JWT tokens
- Protected routes

### Task Management
- Create, read, update, and delete tasks
- Set task priority (low, medium, high)
- Add task deadlines
- Task descriptions

### User Interface
- **Drag-and-Drop**: Reorder tasks by dragging
- **Filtering**: View all, active, or completed tasks
- **Responsive Design**: Works on desktop and mobile
- **Bootstrap UI**: Clean, modern interface
- **Task Status**: Mark tasks as completed
- **Overdue Alerts**: Visual indicators for overdue tasks

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/reorder` - Reorder tasks

### Users (Protected)
- `GET /api/users/profile` - Get user profile

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- SQL injection prevention with parameterized queries
- CORS enabled
- Protected API routes

## 🎨 Technology Stack

### Frontend
- React 18
- React Bootstrap for UI components
- React Beautiful DnD for drag-and-drop
- Axios for HTTP requests
- React Router for navigation

### Backend
- Express.js
- MySQL2 for database
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

### Database
- MySQL with relational schema
- Indexed queries for performance
- Cascading deletes for data integrity

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=task_management
JWT_SECRET=your_jwt_secret_key_change_this
JWT_EXPIRE=7d
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
```bash
cd backend
npm install
# Update DATABASE_URL in environment
npm start
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build/ folder
```

## 📚 Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [Database README](./database/README.md)

## 🐛 Troubleshooting

### Database Connection Failed
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database is initialized with `init.sql`

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Ensure CORS is enabled

### Dependencies Installation Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is compatible

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Task Management System - Full Stack Application

---

**Start managing your tasks efficiently today!** 🎯
