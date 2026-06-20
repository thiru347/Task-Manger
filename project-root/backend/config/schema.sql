-- Run this file to set up the database

CREATE DATABASE IF NOT EXISTS taskmanager;

USE taskmanager;

CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Some sample data to test
INSERT INTO tasks (title, description, status) VALUES
('Setup Project', 'Initialize the project repository and install all required dependencies for both frontend and backend.', 'Completed'),
('Design UI Wireframes', 'Create wireframes for the dashboard and add task pages using Figma or any design tool.', 'In Progress'),
('Build Task APIs', 'Create REST APIs for get, create, update and delete tasks using Node.js and Express.', 'Pending');
