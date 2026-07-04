import { useState } from "react";

// Splits an ISO datetime into separate date and time strings for input fields
function splitDateTime(iso) {
  if (!iso) return { date: "", time: "" };
  const d = new Date(iso);
  const date = d.toISOString().slice(0, 10);
  const time = d.toTimeString().slice(0, 5);
  return { date, time };
}

export default function TaskFormModal({ lists, task, defaultListId, onClose, onSave }) {
  const editing = Boolean(task);
  const initial = splitDateTime(task?.dueDate);

  const [title, setTitle] = useState(task?.title || "");
  const [notes, setNotes] = useState(task?.notes || "");
  const [list, setList] = useState(task?.list || defaultListId || (lists[0] && lists[0]._id) || "");
  const [priority, setPriority] = useState(task?.priority || "medium");
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !list) return;

    let dueDate = null;
    if (date) {
      dueDate = new Date(`${date}T${time || "00:00"}`).toISOString();
    }

    onSave({
      title: title.trim(),
      notes,
      list,
      priority,
      dueDate,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{editing ? "Edit Task" : "New Task"}</h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="field">
            <label>Title</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Finish React portfolio section"
              required
            />
          </div>

          <div className="field">
            <label>Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional details..."
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label>List</label>
              <select value={list} onChange={(e) => setList(e.target.value)} required>
                {lists.map((l) => (
                  <option key={l._id} value={l._id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>Due date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="field">
              <label>Due time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                disabled={!date}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editing ? "Save Changes" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
