// Import express and controller functions
import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

// Create a new router instance
const router = express.Router();

// Route to get all tasks
router.get("/", getTasks);
// Route to create a new task
router.post("/", createTask);
// Route to update a task by ID
router.put("/:id", updateTask);
// Route to delete a task by ID
router.delete("/:id", deleteTask);

// Export the router for use in server.js
export default router;
