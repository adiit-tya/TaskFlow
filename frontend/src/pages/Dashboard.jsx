import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { deleteTask, getTaskStats, getTasks } from "../services/taskService";

const emptyStats = { total: 0, pending: 0, inProgress: 0, completed: 0 };

export default function Dashboard() {
  const location = useLocation();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(location.state?.successMessage || "");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const filters = {};
      if (debouncedSearch.trim()) filters.search = debouncedSearch.trim();
      if (priority) filters.priority = priority;
      if (status) filters.status = status;
      setTasks(await getTasks(filters));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load your tasks.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, priority, status]);

  const loadStats = useCallback(async () => {
    try {
      setStats(await getTaskStats());
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load task statistics.");
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => setSuccess(""), 3000);
    return () => clearTimeout(timer);
  }, [success]);

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;

    try {
      await deleteTask(task._id);
      setSuccess("Task deleted.");
      await Promise.all([loadTasks(), loadStats()]);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete this task.");
    }
  };

  const statCards = [
    { label: "Total", value: stats.total, tone: "stat-blue" },
    { label: "Pending", value: stats.pending, tone: "stat-amber" },
    { label: "In Progress", value: stats.inProgress, tone: "stat-violet" },
    { label: "Completed", value: stats.completed, tone: "stat-green" },
  ];

  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Your day, in focus.</h1>
            <p className="dashboard-copy">A little structure makes room for great work.</p>
          </div>
          <Link className="button button-primary add-task-button" to="/tasks/new">
            <span aria-hidden="true">+</span> Add task
          </Link>
        </div>

        {success && <div className="success-banner" role="status">{success}</div>}

        <section className="stats-grid" aria-label="Task statistics">
          {statCards.map((card) => (
            <article className="stat-card" key={card.label}>
              <span className={`stat-icon ${card.tone}`} aria-hidden="true">
                {card.label === "Total" ? "▦" : card.label === "Pending" ? "◷" : card.label === "In Progress" ? "↗" : "✓"}
              </span>
              <div>
                <p>{card.label}</p>
                <strong>{card.value}</strong>
              </div>
            </article>
          ))}
        </section>

        <section className="tasks-section">
          <div className="tasks-header">
            <div>
              <h2>Your tasks</h2>
              <p>Keep track of what matters most.</p>
            </div>
            <span className="task-count">{tasks.length} {tasks.length === 1 ? "task" : "tasks"}</span>
          </div>

          <div className="task-filters">
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search tasks"
              />
            </label>
            <select
              aria-label="Filter by priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="">All priorities</option>
              <option value="Low">Low priority</option>
              <option value="Medium">Medium priority</option>
              <option value="High">High priority</option>
            </select>
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {error && <div className="error-banner" role="alert">{error}</div>}
          {loading ? (
            <p className="state-message">Loading tasks...</p>
          ) : tasks.length ? (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskCard key={task._id} task={task} onDelete={handleDelete} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="placeholder-icon" aria-hidden="true">✓</span>
              <h3>{search || priority || status ? "No matching tasks" : "Nothing on your list yet"}</h3>
              <p>
                {search || priority || status
                  ? "Try a different search or filter."
                  : "Add a task to get your day moving."}
              </p>
              {!search && !priority && !status && (
                <Link className="button button-outline" to="/tasks/new">Create your first task</Link>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
