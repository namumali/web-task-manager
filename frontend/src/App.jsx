// Main App component for the Task Manager
import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import './App.css';

function App() {
  // State for all tasks and the current filter
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Fetch tasks from the backend on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch all tasks from the backend API
  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  // Add a new task
  const handleAdd = async (task) => {
    await addTask(task);
    fetchTasks();
  };

  // Toggle completion status of a task
  const handleToggle = async (id, completed) => {
    await updateTask(id, { completed });
    fetchTasks();
  };

  // Delete a task
  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  // Update a task (title/description)
  const handleUpdate = async (id, updates) => {
    await updateTask(id, updates);
    fetchTasks();
  };

  // Sort tasks by createdAt descending (most recent first)
  const sortedTasks = [...tasks].sort((a, b) => {
    if (!a.createdAt || !b.createdAt) return 0;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Filter tasks based on the selected filter
  const filteredTasks = sortedTasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "incomplete") return !task.completed;
    return true;
  });

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      {/* App title */}
      <h1>Task Manager</h1>
      {/* Task creation form */}
      <TaskForm onAdd={handleAdd} />

      {/* Filter buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("incomplete")}>Incomplete</button>
      </div>

      {/* Task list */}
      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

// Export the App component
export default App;
