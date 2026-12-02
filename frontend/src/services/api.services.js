import { AUTH_TOKEN_KEY } from "../constants/auth";

export async function request(path, method = "GET", body) {
  const headers = {};
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`/api${path}`, {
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
