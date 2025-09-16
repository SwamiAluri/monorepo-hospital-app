import React, { useState } from "react";
import { authReset } from "../../lib/backend";

export const ResetPasswordFlow: React.FC = () => {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const handleReset = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      await authReset(email, token, newPassword);
      setMsg("Password reset successful. Please login with new password.");
    } catch (err) {
      setMsg("Error: " + (err as Error).message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Reset Password</h3>
      <form onSubmit={handleReset}>
        <div>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </div>
        <div>
          <label>Reset token</label>
          <input value={token} onChange={(e) => setToken(e.target.value)} />
        </div>
        <div>
          <label>New password</label>
          <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" />
        </div>
        <button type="submit">Reset</button>
      </form>
      {msg && <div style={{ marginTop: 12 }}>{msg}</div>}
    </div>
  );
};
