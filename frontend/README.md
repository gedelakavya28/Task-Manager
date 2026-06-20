# Task Management Frontend

React-based frontend for the task management system with drag-and-drop functionality.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

- User authentication (register/login)
- Create, update, and delete tasks
- Drag-and-drop task reordering
- Task filtering (all, active, completed)
- Task prioritization
- Deadline tracking
- Responsive Bootstrap UI
- Real-time updates

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Build for Production

```bash
npm run build
```
