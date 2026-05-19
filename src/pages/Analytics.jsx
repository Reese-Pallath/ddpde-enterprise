import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const growthData = [
  { month: "Jan", users: 100 },
  { month: "Feb", users: 200 },
  { month: "Mar", users: 400 },
  { month: "Apr", users: 600 },
  { month: "May", users: 850 },
];

const featureData = [
  { feature: "Search", value: 72 },
  { feature: "AI", value: 58 },
  { feature: "Reports", value: 45 },
];

export default function Analytics() {
  return (
    <div className="page">
      <Sidebar />

      <div className="content">
        <Topbar title="Analytics" />

        <div className="grid grid-2">
          <div
            className="card"
            style={{
              height: 400,
              padding: 20,
            }}
          >
            <h2>User Growth</h2>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <LineChart data={growthData}>
                <CartesianGrid stroke="#1e293b" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                  dataKey="users"
                  stroke="#3b82f6"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div
            className="card"
            style={{
              height: 400,
              padding: 20,
            }}
          >
            <h2>Feature Adoption</h2>

            <ResponsiveContainer
              width="100%"
              height="90%"
            >
              <BarChart data={featureData}>
                <CartesianGrid stroke="#1e293b" />

                <XAxis dataKey="feature" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#3b82f6"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}