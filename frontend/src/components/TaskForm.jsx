// React component for the task creation form
import { useState } from "react";

function TaskForm({ onAdd }) {
  // State for task title and description
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // Prevent empty titles
    onAdd({ title, description }); // Call parent handler
    setTitle(""); // Reset title
    setDescription(""); // Reset description
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      {/* Input for task title */}
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      {/* Input for optional description */}
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {/* Add button */}
      <button type="submit" className="btn-light">Add</button>
    </form>
  );
}

// Export the TaskForm component
export default TaskForm;
