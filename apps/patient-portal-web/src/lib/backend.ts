export type LoginResponse = { token: string; user?: { id: string; email: string; fullName?: string } };

const AUTH_URL = import.meta.env.VITE_AUTH_URL ?? "http://localhost:5000";

async function requestJson<T = any>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${AUTH_URL}${path}`, init);
  if (!res.ok) {
    const txt = await res.text().catch(() => null);
    throw new Error(`HTTP ${res.status} ${res.statusText} ${txt ? '- ' + txt : ''}`);
  }
  return res.json();
}

export async function authLogin(email: string, password: string): Promise<LoginResponse> {
  return requestJson<LoginResponse>("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function authRegister(email: string, password: string, fullName?: string) {
  return requestJson("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, fullName }),
  });
}

export async function authForgot(email: string) {
  return requestJson("/api/auth/forgot", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
}

export async function authReset(email: string, token: string, newPassword: string) {
  return requestJson("/api/auth/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, token, newPassword }),
  });
}

export function ssoRedirectUrl(provider: string) {
  return `${AUTH_URL}/api/auth/sso/${provider}`;
}
