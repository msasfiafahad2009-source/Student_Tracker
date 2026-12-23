export default function Header({ pendingCount }) {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
      <div>
        <h1 style={{ margin: 0 }}>Student Task Tracker</h1>
        <p style={{ margin: "0.25rem 0 0", color: "#555" }}>Manage your tasks and deadlines</p>
      </div>
      <div style={{ background: "#eef2ff", padding: "0.5rem 1rem", borderRadius: "8px", fontWeight: "bold", color: "#3730a3" }}>
        Pending Tasks: {pendingCount}
      </div>
    </header>
  );
}