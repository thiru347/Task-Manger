# Mini Project Management Portal

A full-stack web application to manage project tasks, built as part of the o2h Full Stack Application Developer Fresher Hiring Assessment.

## Features Included

### Frontend (React)
- **Dashboard Page**: View all tasks in a modern glassmorphism grid, filter by status, search by title, and see dashboard statistics (Total, Pending, Completed).
- **Add Task Page**: Create new tasks with form validation (Title required, Description min 20 characters).
- **Dark Mode**: Toggle between light and dark themes.
- **Responsive UI**: Mobile-friendly design with custom loading indicators, empty states, and toast notifications.

### Backend (Node.js/Express & MySQL)
- REST APIs to perform CRUD operations on tasks.
- SQL queries to store and manage task data.

---

## Setup Steps

### 1. Database Setup
1. Ensure MySQL is installed and running on your machine.
2. Create a database named `taskmanager`.
3. Create the `tasks` table using the following SQL:
   ```sql
   CREATE TABLE tasks (
       id INT AUTO_INCREMENT PRIMARY KEY,
       title VARCHAR(255) NOT NULL,
       description TEXT NOT NULL,
       status VARCHAR(50) DEFAULT 'Pending',
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your database credentials:
   - Open the `backend/.env` file.
   - Update `DB_PASSWORD` (and `DB_USER` if necessary) with your MySQL credentials.
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5000*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   *The app will automatically open in your browser at http://localhost:3000*

---

## API Documentation

### 1. Get All Tasks
- **URL**: `/tasks`
- **Method**: `GET`
- **Response**: Array of task objects.
  ```json
  [
    {
      "id": 1,
      "title": "Build Login Page",
      "description": "Create a responsive login page",
      "status": "Pending",
      "created_at": "2026-06-20T10:00:00.000Z"
    }
  ]
  ```

### 2. Create a Task
- **URL**: `/tasks`
- **Method**: `POST`
- **Body**:
  ```json
  {
    "title": "Build Login Page",
    "description": "Create a responsive login page",
    "status": "Pending"
  }
  ```
- **Response**: Details of the created task.

### 3. Update Task Status
- **URL**: `/tasks/:id`
- **Method**: `PUT`
- **Body**:
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response**: Success message indicating the status was updated.

### 4. Delete a Task
- **URL**: `/tasks/:id`
- **Method**: `DELETE`
- **Response**: Success message indicating the task was removed.

---

## Assumptions Made
1. **Database:** It is assumed the local MySQL server is running on the default port `3306`.
2. **Frontend Routing:** React Router is used to strictly separate the "Dashboard" and "Add Task" pages as per the assignment requirements.
3. **Advanced Features:** Search, Filtering, and Dashboard Statistics are implemented purely on the frontend to minimize backend complexity while still fulfilling the "Advanced Version" bonus points.
