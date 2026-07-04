function formatDueDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  const dateStr = d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const timeStr = d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  return `${dateStr} · ${timeStr}`;
}

export default function TaskItem({ task, listName, onToggle, onEdit, onDelete }) {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <button className="checkbox" onClick={() => onToggle(task._id)} title="Toggle complete">
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-body">
        <div className="task-title">{task.title}</div>
        {task.notes && (
          <div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 4 }}>{task.notes}</div>
        )}
        <div className="task-meta">
          {listName && <span className="badge">{listName}</span>}
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          {task.dueDate && (
            <span className={`badge ${isOverdue ? "overdue" : ""}`}>
              📅 {formatDueDate(task.dueDate)}
              {isOverdue ? " (overdue)" : ""}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">
          ✏️
        </button>
        <button className="icon-btn" onClick={() => onDelete(task._id)} title="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
}
