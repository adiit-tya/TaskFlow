import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { createTask, getTask, updateTask } from "../services/taskService";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

export default function TaskForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;

    getTask(id)
      .then((task) => {
        setForm({
          title: task.title || "",
          description: task.description || "",
          priority: task.priority || "Medium",
          status: task.status || "Pending",
          dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
        });
      })
      .catch((requestError) => {
        setError(requestError.response?.data?.message || "Unable to load this task.");
      })
      .finally(() => setLoading(false));
  }, [editing, id]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }
    if (form.title.trim().length > 100) {
      setError("Task title cannot be longer than 100 characters.");
      return;
    }
    if (form.description.length > 500) {
      setError("Description cannot be longer than 500 characters.");
      return;
    }

    setSaving(true);
    const taskData = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || undefined,
    };

    try {
      if (editing) {
        await updateTask(id, taskData);
      } else {
        await createTask(taskData);
      }
      navigate("/", {
        replace: true,
        state: { successMessage: editing ? "Task updated." : "Task created." },
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save this task.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="task-form-page">
        <button className="back-link" type="button" onClick={() => navigate("/")}>
          <span aria-hidden="true">←</span> Back to tasks
        </button>
        <section className="task-form-card">
          <p className="eyebrow">{editing ? "UPDATE TASK" : "NEW TASK"}</p>
          <h1>{editing ? "Edit task" : "Create a task"}</h1>
          <p className="task-form-intro">Keep the important details in one place.</p>
          {loading ? (
            <p className="state-message">Loading task...</p>
          ) : (
            <form className="task-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                maxLength={100}
                value={form.title}
                onChange={handleChange}
                placeholder="What needs to get done?"
              />
              <div className="field-hint">{form.title.length}/100 characters</div>

              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                maxLength={500}
                rows={4}
                value={form.description}
                onChange={handleChange}
                placeholder="Add a few helpful details..."
              />
              <div className="field-hint">{form.description.length}/500 characters</div>

              <div className="task-form-row">
                <div>
                  <label htmlFor="priority">Priority</label>
                  <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="status">Status</label>
                  <select id="status" name="status" value={form.status} onChange={handleChange}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <label htmlFor="dueDate">Due date <span className="optional-label">Optional</span></label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={form.dueDate}
                onChange={handleChange}
              />

              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="task-form-actions">
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => navigate("/")}
                >
                  Cancel
                </button>
                <button className="button button-primary" disabled={saving}>
                  {saving ? "Saving..." : editing ? "Save changes" : "Create task"}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
