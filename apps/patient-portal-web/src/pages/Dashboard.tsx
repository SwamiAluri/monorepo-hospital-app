import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export const DashboardPage: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [adminResp, setAdminResp] = useState<string | null>(null);

  async function callAdmin() {
    if (!token) return;
    try {
      // call admin endpoint directly
      const res = await fetch(`${import.meta.env.VITE_AUTH_URL ?? "http://localhost:5000"}/api/admin/secret`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json();
      setAdminResp(JSON.stringify(body));
    } catch (err) {
      setAdminResp("Error: " + (err as Error).message);
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <div>
        <strong>User</strong>
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </div>
      <div>
        <button onClick={callAdmin}>Call Admin Secret</button>
      </div>
      {adminResp && <pre>{adminResp}</pre>}
      <div style={{ marginTop: 20 }}>
        <button onClick={() => logout()}>Logout</button>
      </div>
    </div>
  );
};
