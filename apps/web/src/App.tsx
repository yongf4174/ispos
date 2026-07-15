import { useEffect, useState } from "react";
import "./App.css";

type HealthResponse = {
  status: string;
  application: string;
  version: string;
  timestamp: string;
};

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setHealth(null));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🚀 ISPOS</h1>
      <h2>ISP Operating System</h2>

      <hr />

      <h3>System Status</h3>

      <p>🟢 Frontend: Running</p>

      <p>
        {health ? "🟢 Backend API: Connected" : "🔴 Backend API: Offline"}
      </p>

      <p>
        {health
          ? `Version: ${health.version}`
          : "Version: Unknown"}
      </p>

      <p>🟡 Database: Pending</p>

      <hr />

      <h3>Upcoming Modules</h3>

      <ul>
        <li>👥 Customer Management</li>
        <li>🌐 MikroTik Integration</li>
        <li>💳 Billing</li>
        <li>📄 Invoices</li>
        <li>📡 Network Monitoring</li>
        <li>📊 Reports</li>
        <li>⚙️ Settings</li>
      </ul>
    </div>
  );
}

export default App;