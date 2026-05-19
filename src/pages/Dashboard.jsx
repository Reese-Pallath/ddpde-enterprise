import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { name: "May", users: 100 },
  { name: "Jun", users: 250 },
  { name: "Jul", users: 500 },
  { name: "Aug", users: 700 },
];

export default function Dashboard() {
  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Dashboard" />

        <div className="grid grid-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card stat">
              <h3>Total Users</h3>
              <h1>128,450</h1>
            </div>
          ))}
        </div>

        <div
          className="card"
          style={{
            marginTop: 20,
            padding: 20,
            height: 400,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid stroke="#1e293b" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Line
                dataKey="users"
                stroke="#3b82f6"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}