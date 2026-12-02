import { AUTH_TOKEN_KEY } from "../constants/auth";

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export async function request(path, method = "GET", body) {
  const headers = {};
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(result?.message || "No se pudo completar la solicitud");
    error.status = response.status;
    throw error;
  }

  return result;
}
