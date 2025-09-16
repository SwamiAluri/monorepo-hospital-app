import React, { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export const SignupPasswordFlow: React.FC<{ emailProp?: string; fullNameProp?: string }> = ({ emailProp, fullNameProp }) => {
  const { register } = useAuth();
  const [email, setEmail] = useState(emailProp ?? "");
  const [fullName, setFullName] = useState(fullNameProp ?? "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const finish = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setBusy(true);
    try {
      await register(email, password, fullName);
      alert("Signup done — you will be logged in.");
    } catch (err) {
      alert("Signup failed: " + (err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Finalize Signup</h3>
      <form onSubmit={finish}>
        <div>
          <label>Full name</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </div>
        <div>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </div>
        <div>
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        </div>
        <button type="submit" disabled={busy}>{busy ? "Registering..." : "Register"}</button>
      </form>
    </div>
  );
};
