// Import mongoose for MongoDB object modeling
import mongoose from "mongoose";

// Define the schema for a Task document
const taskSchema = new mongoose.Schema(
  {
    // Title of the task (required)
    title: { type: String, required: true },
    // Optional description of the task
    description: { type: String },
    // Completion status (default: false)
    completed: { type: Boolean, default: false },
    // Optional due date
    dueDate: { type: Date },
    // Priority with allowed values
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low"
    }
  },
  { timestamps: true } // Automatically add createdAt and updatedAt
);

// Create the Task model from the schema
const Task = mongoose.model("tasks", taskSchema);

// Export the Task model
export default Task;
