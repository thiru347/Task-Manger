import axios from "axios";

const BASE_URL = "http://localhost:5000";

// get all tasks
export const fetchTasks = async () => {
  const response = await axios.get(`${BASE_URL}/tasks`);
  return response.data;
};

// create task
export const addTask = async (taskData) => {
  const response = await axios.post(`${BASE_URL}/tasks`, taskData);
  return response.data;
};

// mark task as completed
export const completeTask = async (id) => {
  const response = await axios.put(`${BASE_URL}/tasks/${id}`, {
    status: "Completed",
  });
  return response.data;
};

// delete task
export const removeTask = async (id) => {
  const response = await axios.delete(`${BASE_URL}/tasks/${id}`);
  return response.data;
};
