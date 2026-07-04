import TaskItem from "./TaskItem";

export default function TaskList({ tasks, listsById, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <div className="empty-state">No tasks here yet. Add one to get started 🚀</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          listName={listsById[task.list]?.name}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
