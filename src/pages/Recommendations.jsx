import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const recommendations = [
  {
    title:
      "Improve Onboarding Experience",
    impact: "8.7/10",
    priority: "High",
  },

  {
    title:
      "Prioritize Bulk Upload Feature",
    impact: "8.1/10",
    priority: "High",
  },

  {
    title:
      "Reduce Churn for Power Users",
    impact: "6.9/10",
    priority: "Medium",
  },
];

export default function Recommendations() {
  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="AI Recommendations" />

        <div className="grid">
          {recommendations.map((r, i) => (
            <div
              key={i}
              className="card"
              style={{
                padding: 24,
              }}
            >
              <h2>{r.title}</h2>

              <p
                style={{
                  marginTop: 10,
                  color: "#94a3b8",
                }}
              >
                Expected Impact:
                {r.impact}
              </p>

              <div
                style={{
                  marginTop: 12,
                  color:
                    r.priority === "High"
                      ? "#ef4444"
                      : "#f59e0b",
                }}
              >
                {r.priority} Priority
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}