import axios from "axios";

const BASE_URL = "http://localhost:5000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 5000,
  };
};

export const loginUser = async (email, password) => {
  const response = await axios.post(`${BASE_URL}/auth/login`, { email, password });
  return response.data;
};

// get all tasks
export const fetchTasks = async () => {
  const response = await axios.get(`${BASE_URL}/tasks`, getAuthHeaders());
  return response.data;
};

// create task
export const addTask = async (taskData) => {
  const response = await axios.post(`${BASE_URL}/tasks`, taskData, getAuthHeaders());
  return response.data;
};

// mark task as completed
export const completeTask = async (id) => {
  const response = await axios.put(`${BASE_URL}/tasks/${id}`, { status: "Completed" }, getAuthHeaders());
  return response.data;
};

// delete task
export const removeTask = async (id) => {
  const response = await axios.delete(`${BASE_URL}/tasks/${id}`, getAuthHeaders());
  return response.data;
};
