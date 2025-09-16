export type LoginResponse = {
  token: string;
  user?: { id: string; email: string; fullName?: string };
};

const AUTH_URL = import.meta.env.VITE_AUTH_URL ?? "http://localhost:5000";

async function postJson<T = any>(url: string, body: any, token?: string): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

async function getJson<T = any>(url: string, token?: string): Promise<T> {
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const url = `${AUTH_URL}/api/auth/login`;
  return postJson<LoginResponse>(url, { email, password });
}

export async function register(email: string, password: string, fullName?: string) {
  const url = `${AUTH_URL}/api/auth/register`;
  return postJson(url, { email, password, fullName });
}

export async function getAdminSecret(token: string) {
  const url = `${AUTH_URL}/api/admin/secret`;
  return getJson(url, token);
}

// You can add typed wrappers for other endpoints here.
export const api = { login, register, getAdminSecret };
