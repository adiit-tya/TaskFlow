import { Link } from "react-router-dom";

export default function TaskCard({ task, onDelete }) {
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <article className="task-card">
      <div className="task-card-main">
        <div className="task-badges">
          <span className={`task-badge priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span
            className={`task-badge status-${task.status
              .toLowerCase()
              .replaceAll(" ", "-")}`}
          >
            {task.status}
          </span>
        </div>
        <h3>{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        {dueDate && <p className="task-due">Due {dueDate}</p>}
      </div>
      <div className="task-actions">
        <Link className="button button-outline button-small" to={`/tasks/${task._id}/edit`}>
          Edit
        </Link>
        <button
          className="button button-danger button-small"
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
