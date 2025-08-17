// React component for rendering a list of tasks
import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  // Show a message if there are no tasks
  if (tasks.length === 0) return <p>No tasks found</p>;

  // Render each task using the TaskItem component
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}

// Export the TaskList component
export default TaskList;
