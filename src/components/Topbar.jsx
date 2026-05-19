export default function Topbar({ title }) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        <p style={{ color: "#94a3b8" }}>
          Enterprise Product Analytics
        </p>
      </div>

      <div
        className="card"
        style={{
          padding: 12,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "#3b82f6",
          }}
        />

        <div>
          <div>Alex Chen</div>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>
            Product Manager
          </div>
        </div>
      </div>
    </div>
  );
}