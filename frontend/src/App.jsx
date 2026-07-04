import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import TaskFormModal from "./components/TaskFormModal";
import * as api from "./api";

export default function App() {
  const [lists, setLists] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activeListId, setActiveListId] = useState(null); // null = "All Tasks"
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const listsById = useMemo(
    () => Object.fromEntries(lists.map((l) => [l._id, l])),
    [lists]
  );

  const loadAll = async () => {
    try {
      setLoading(true);
      const [listsRes, tasksRes] = await Promise.all([api.getLists(), api.getTasks()]);
      setLists(listsRes.data);
      setTasks(tasksRes.data);
      setError("");
    } catch (err) {
      setError("Could not connect to the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const visibleTasks = activeListId
    ? tasks.filter((t) => t.list === activeListId)
    : tasks;

  const handleCreateList = async (name, color) => {
    const res = await api.createList({ name, color });
    setLists((prev) => [...prev, res.data]);
  };

  const handleDeleteList = async (id) => {
    await api.deleteList(id);
    setLists((prev) => prev.filter((l) => l._id !== id));
    setTasks((prev) => prev.filter((t) => t.list !== id));
    if (activeListId === id) setActiveListId(null);
  };

  const handleToggle = async (id) => {
    // optimistic update
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed: !t.completed } : t))
    );
    try {
      await api.toggleTask(id);
    } catch {
      loadAll(); // revert by refetching if it failed
    }
  };

  const handleDeleteTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const openNewTaskModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditTaskModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = async (data) => {
    if (editingTask) {
      const res = await api.updateTask(editingTask._id, data);
      setTasks((prev) => prev.map((t) => (t._id === editingTask._id ? res.data : t)));
    } else {
      const res = await api.createTask(data);
      setTasks((prev) => [...prev, res.data]);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const activeListName = activeListId ? listsById[activeListId]?.name : "All Tasks";

  return (
    <div className="app">
      <Sidebar
        lists={lists}
        activeListId={activeListId}
        onSelectList={setActiveListId}
        onCreateList={handleCreateList}
        onDeleteList={handleDeleteList}
      />

      <main className="main">
        <div className="main-header">
          <h2>{activeListName}</h2>
          <button
            className="btn-primary"
            onClick={openNewTaskModal}
            disabled={lists.length === 0}
            title={lists.length === 0 ? "Create a list first" : "Add task"}
          >
            + Add Task
          </button>
        </div>

        {error && <div style={{ color: "var(--danger)", marginBottom: 16 }}>{error}</div>}

        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : lists.length === 0 ? (
          <div className="empty-state">Create your first list from the sidebar to get started.</div>
        ) : (
          <TaskList
            tasks={visibleTasks}
            listsById={listsById}
            onToggle={handleToggle}
            onEdit={openEditTaskModal}
            onDelete={handleDeleteTask}
          />
        )}
      </main>

      {modalOpen && (
        <TaskFormModal
          lists={lists}
          task={editingTask}
          defaultListId={activeListId}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
}
