// React component for displaying a single task item
import { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  // State for edit mode, title, and description
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");

  // Save the updated task
  const save = () => {
    if (!title.trim()) return; // Prevent empty titles
    onUpdate(task._id, { title, description }); // Call parent update handler
    setEditing(false); // Exit edit mode
  };

  return (
    <li className={`task-item${task.completed ? ' completed' : ''}`}>
      {/* Display task details or edit fields */}
      {!editing ? (
        <div className="task-details">
          {/* Task title */}
          <h3>{task.title}</h3>
          {/* Task description if present */}
          {task.description && <p>{task.description}</p>}
          {/* Created and updated timestamps if present */}
          {task.createdAt && (
            <small style={{ color: '#888', display: 'block', marginTop: 6 }}>
              Created: {new Date(task.createdAt).toLocaleString()}
            </small>
          )}
          {task.updatedAt && (
            <small style={{ color: '#888', display: 'block' }}>
              Updated: {new Date(task.updatedAt).toLocaleString()}
            </small>
          )}
        </div>
      ) : (
        <div style={{ display: "flex", gap: 8, width: "100%" }}>
          {/* Editable input for title */}
          <input
            style={{ flex: 1, padding: 8, borderRadius: 6 }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {/* Editable input for description */}
          <input
            style={{ flex: 1, padding: 8, borderRadius: 6 }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      )}

      {/* Task action buttons */}
      <div className="task-actions">
        {!editing ? (
          <>
            {/* Toggle completion button */}
            <button className="btn-light" onClick={() => onToggle(task._id, !task.completed)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            {/* Edit button */}
            <button className="btn-light" onClick={() => setEditing(true)}>Edit</button>
          </>
        ) : (
          <>
            {/* Save and cancel buttons in edit mode */}
            <button className="btn-light" onClick={save}>Save</button>
            <button className="btn-light" onClick={() => setEditing(false)}>Cancel</button>
          </>
        )}

        {/* Delete button */}
        <button className="delete" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </li>
  );
}

// Export the TaskItem component
export default TaskItem;
