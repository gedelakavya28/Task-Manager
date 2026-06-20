# Task Management Backend

Express.js API for task management system with JWT authentication.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example` and update values:
```bash
cp .env.example .env
```

3. Setup MySQL database (see database/init.sql)

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks (protected)
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)
- `POST /api/tasks/reorder` - Reorder tasks (protected)

### Users
- `GET /api/users/profile` - Get user profile (protected)
