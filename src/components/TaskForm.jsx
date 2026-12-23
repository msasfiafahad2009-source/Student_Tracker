import { useEffect, useState } from "react";

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority || "Medium");
      setDueDate(editingTask.due_date ? editingTask.due_date.slice(0, 10) : "");
      setError("");
    } else {
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      setError("");
    }
  }, [editingTask]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!dueDate) {
      setError("Due date is required.");
      return;
    }
    setError("");
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      due_date: dueDate,
      status: editingTask ? editingTask.status : "Pending",
    });
    if (!editingTask) {
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: "#f9fafb", padding: "1rem", borderRadius: "8px", marginBottom: "1.5rem", border: "1px solid #e5e7eb" }}>
      <h3 style={{ marginTop: 0 }}>{editingTask ? "Edit Task" : "Add New Task"}</h3>
      {error && <p style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.5rem", borderRadius: "4px" }}>{error}</p>}
      <div style={{ display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
        <input
          type="text"
          placeholder="Task title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "0.5rem" }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: "0.5rem" }}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ padding: "0.5rem" }}
        />
      </div>
      <div style={{ marginTop: "0.75rem", display: "flex", gap: "0.5rem" }}>
        <button type="submit" style={{ padding: "0.5rem 1rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
          {editingTask ? "Save Changes" : "Add Task"}
        </button>
        {editingTask && (
          <button type="button" onClick={onCancelEdit} style={{ padding: "0.5rem 1rem", background: "#e5e7eb", border: "none", borderRadius: "6px", cursor: "pointer" }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}