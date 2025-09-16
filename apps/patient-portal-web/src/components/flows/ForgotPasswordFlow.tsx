import React, { useState } from "react";
import { authForgot } from "../../lib/backend";

export const ForgotPasswordFlow: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const handleForgot = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      const res = await authForgot(email);
      // dev endpoint returns token; show it for convenience
      if ((res as any).token) {
        setToken((res as any).token);
        setMessage("Reset token generated (dev). Use it in reset step.");
      } else {
        setMessage("If user exists, a reset email was sent (production behavior).");
      }
    } catch (err) {
      setMessage("Error: " + (err as Error).message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded shadow w-full max-w-md mx-auto">
        <h3 className="text-2xl font-bold text-blue-600 mb-6">Forgot Password</h3>
        <form onSubmit={handleForgot} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="border rounded px-3 py-2 w-full" />
          </div>
          <button type="submit" className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition">Request reset</button>
        </form>
        {message && <div className="mt-4 text-sm text-gray-700">{message}</div>}
        {token && <pre className="mt-4 bg-gray-100 p-2 rounded text-xs">{token}</pre>}
      </div>
    </div>
  );
};
