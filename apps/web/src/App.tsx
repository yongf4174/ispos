function App() {
  return (
    <main
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        maxWidth: "960px",
        margin: "0 auto",
        padding: "3rem",
        lineHeight: 1.6,
      }}
    >
      <h1>🚀 ISPOS</h1>

      <p style={{ fontSize: "1.2rem", color: "#666" }}>
        ISP Operating System
      </p>

      <hr style={{ margin: "2rem 0" }} />

      <h2>System Status</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <tbody>
          <tr>
            <td>Frontend</td>
            <td>✅ Running</td>
          </tr>

          <tr>
            <td>Backend API</td>
            <td>⏳ Not Connected</td>
          </tr>

          <tr>
            <td>Database</td>
            <td>⏳ Pending</td>
          </tr>

          <tr>
            <td>Version</td>
            <td>0.1.0</td>
          </tr>
        </tbody>
      </table>

      <hr style={{ margin: "2rem 0" }} />

      <h2>Upcoming Modules</h2>

      <ul>
        <li>👥 Customer Management</li>
        <li>🌐 MikroTik Integration</li>
        <li>💳 Billing</li>
        <li>📄 Invoices</li>
        <li>📡 Network Monitoring</li>
        <li>📊 Reports</li>
        <li>⚙️ Settings</li>
      </ul>

      <hr style={{ margin: "2rem 0" }} />

      <p>
        <strong>ISPOS Development Environment</strong>
      </p>
    </main>
  );
}

export default App;