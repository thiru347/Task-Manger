# Task Manager Portal

A simple full-stack web app to manage project tasks. Built with React.js (frontend) and Node.js + Express (backend), using MySQL as the database.

---

## Features

- View all tasks on the dashboard
- Create a new task with validation
- Mark a task as completed
- Delete a task
- Filter tasks by status (All / Pending / In Progress / Completed)
- Dark mode toggle
- Responsive design (works on mobile)
- Loading indicator and empty state

---

## Tech Stack

| Layer    | Technology         |
|----------|--------------------|
| Frontend | React.js, Axios, CSS |
| Backend  | Node.js, Express   |
| Database | MySQL              |

---

## Folder Structure

```
project-root/
├── frontend/
│   └── src/
│       ├── components/   → Reusable UI components (Navbar, TaskCard)
│       ├── pages/        → Page components (Dashboard, AddTask)
│       └── services/     → Axios API calls (taskService.js)
└── backend/
    ├── config/           → DB connection and SQL schema
    ├── controllers/      → Business logic
    ├── models/           → Database queries
    └── routes/           → API route definitions
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/task-manager-portal.git
cd task-manager-portal
```

### 2. Setup the Database

Open MySQL and run the schema file:

```bash
mysql -u root -p < backend/config/schema.sql
```

This will create the `taskmanager` database and `tasks` table with some sample data.

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file (or edit the existing one):

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=taskmanager
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### 4. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## API Documentation

### GET /tasks
Returns all tasks.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Build Login Page",
    "description": "Create a responsive login page",
    "status": "Pending",
    "created_at": "2024-01-01T10:00:00.000Z"
  }
]
```

---

### POST /tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with form validation",
  "status": "Pending"
}
```

**Response:**
```json
{
  "message": "Task created successfully",
  "taskId": 4
}
```

---

### PUT /tasks/:id
Update task status (mark as completed).

**Request Body:**
```json
{
  "status": "Completed"
}
```

**Response:**
```json
{
  "message": "Task updated successfully"
}
```

---

### DELETE /tasks/:id
Delete a task by ID.

**Response:**
```json
{
  "message": "Task deleted successfully"
}
```

---

## Assumptions

- The user is already logged in — no authentication is implemented in this version
- Task status can only be: `Pending`, `In Progress`, or `Completed`
- Once a task is marked as Completed, it cannot be edited back
- Description must be at least 20 characters (validated on both frontend and backend)
- MySQL is installed locally and running on port 3306

---

## Git Commit History (Example)

```
Initial project setup
Added MySQL schema and DB connection
Implemented task APIs (GET, POST, PUT, DELETE)
Added validation and error handling in controller
Built React Dashboard with filter and task cards
Built Add Task form with client-side validation
Integrated frontend with backend using Axios
Added dark mode toggle
Added responsive CSS
Updated README with setup and API docs
```

---

## Author

Made as part of o2h Full Stack Developer Fresher Assessment.
