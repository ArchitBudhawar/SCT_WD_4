import { useState } from "react";

const COLORS = ["#00E5FF", "#0AAEFF", "#29D98C", "#FFB020", "#FF5470", "#B084FF"];

export default function Sidebar({ lists, activeListId, onSelectList, onCreateList, onDeleteList }) {
  const [newName, setNewName] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const color = COLORS[lists.length % COLORS.length];
    onCreateList(newName.trim(), color);
    setNewName("");
  };

  return (
    <aside className="sidebar">
      <h1>TaskFlow</h1>

      <div
        className={`list-item ${activeListId === null ? "active" : ""}`}
        onClick={() => onSelectList(null)}
      >
        <span>📋 All Tasks</span>
      </div>

      {lists.map((list) => (
        <div
          key={list._id}
          className={`list-item ${activeListId === list._id ? "active" : ""}`}
          onClick={() => onSelectList(list._id)}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="dot" style={{ background: list.color }} />
            {list.name}
          </span>
          <button
            className="del-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (confirm(`Delete list "${list.name}" and all its tasks?`)) {
                onDeleteList(list._id);
              }
            }}
          >
            ✕
          </button>
        </div>
      ))}

      <form className="new-list-form" onSubmit={handleCreate}>
        <input
          placeholder="New list name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          +
        </button>
      </form>
    </aside>
  );
}
