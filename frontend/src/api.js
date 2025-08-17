import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/api", // backend URL
});

export const getTasks = () => API.get("/tasks");
export const addTask = (task) => API.post("/tasks", task);
export const updateTask = (id, updates) => API.put(`/tasks/${id}`, updates);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
