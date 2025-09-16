import React, { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export const SigninMainFlow: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setBusy(true);
    try {
      await login(email, password);
      // AuthProvider sets token and user; your app will navigate/flow elsewhere as needed
    } catch (err) {
      alert("Login failed: " + (err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Sign in (main)</h3>
      <form onSubmit={handleSignIn}>
        <div>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </div>
        <div>
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </div>
        <div>
          <button type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        </div>
      </form>
      <div style={{ marginTop: 8 }}>
        <a href="/forgot">Forgot password?</a>
      </div>
    </div>
  );
};

