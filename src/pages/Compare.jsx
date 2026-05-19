import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const compareData = [
  {
    metric: "Total Users",
    q1: "112,384",
    q2: "128,450",
  },

  {
    metric: "Revenue",
    q1: "$213,209",
    q2: "$245,860",
  },

  {
    metric: "Conversion",
    q1: "2.96%",
    q2: "3.62%",
  },
];

export default function Compare() {
  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Compare" />

        <div
          className="card"
          style={{
            padding: 20,
          }}
        >
          <table
            style={{
              width: "100%",
            }}
          >
            <thead>
              <tr>
                <th>Metric</th>
                <th>Q1</th>
                <th>Q2</th>
              </tr>
            </thead>

            <tbody>
              {compareData.map((row, i) => (
                <tr key={i}>
                  <td>{row.metric}</td>
                  <td>{row.q1}</td>
                  <td>{row.q2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}