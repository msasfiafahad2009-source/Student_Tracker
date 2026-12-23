export default function TaskList({ tasks, onToggleStatus, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p style={{ color: "#666", textAlign: "center" }}>No tasks found.</p>;
  }

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            background: task.status === "Done" ? "#f0fdf4" : "#fff",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <div>
            <h4 style={{ margin: 0, textDecoration: task.status === "Done" ? "line-through" : "none" }}>
              {task.title}
            </h4>
            {task.description && <p style={{ margin: "0.25rem 0", color: "#555" }}>{task.description}</p>}
            <small style={{ color: "#666" }}>
              Priority: <strong>{task.priority}</strong> | Due: <strong>{task.due_date?.slice(0, 10)}</strong> | Status:{" "}
              <strong>{task.status}</strong>
            </small>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button onClick={() => onToggleStatus(task)} style={{ padding: "0.4rem 0.75rem", cursor: "pointer" }}>
              {task.status === "Done" ? "Mark Pending" : "Mark Done"}
            </button>
            <button onClick={() => onEdit(task)} style={{ padding: "0.4rem 0.75rem", cursor: "pointer" }}>
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              style={{ padding: "0.4rem 0.75rem", background: "#fee2e2", color: "#b91c1c", border: "1px solid #fca5a5", borderRadius: "4px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}