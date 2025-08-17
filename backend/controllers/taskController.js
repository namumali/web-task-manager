// Import the Task model
import Task from "../models/Task.js";

// Controller to get all tasks
// @desc    Get all tasks
// @route   GET /tasks
export const getTasks = async (req, res) => {
  try {
    // Find all tasks and sort by creation date (newest first)
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    // Handle server errors
    res.status(500).json({ message: err.message });
  }
};

// Controller to create a new task
// @desc    Create new task
// @route   POST /tasks
export const createTask = async (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  try {
    // Create a new Task instance and save to DB
    const newTask = new Task({ title, description, dueDate, priority });
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    // Handle validation or save errors
    res.status(400).json({ message: err.message });
  }
};

// Controller to update a task (toggle completion or edit)
// @desc    Update task (toggle completion or edit)
// @route   PUT /tasks/:id
export const updateTask = async (req, res) => {
  try {
    // Find task by ID and update with request body
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    // Handle update errors
    res.status(400).json({ message: err.message });
  }
};

// @desc    Delete task
// @route   DELETE /tasks/:id
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
