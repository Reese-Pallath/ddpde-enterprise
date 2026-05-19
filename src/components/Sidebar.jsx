import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h1 style={{ marginBottom: 30 }}>DDPDE</h1>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/upload">Upload</Link>
      <Link to="/analytics">Analytics</Link>
      <Link to="/recommendations">
        AI Recommendations
      </Link>
      <Link to="/compare">Compare</Link>
      <Link to="/export">Export</Link>
      <Link to="/settings">Settings</Link>
    </div>
  );
}