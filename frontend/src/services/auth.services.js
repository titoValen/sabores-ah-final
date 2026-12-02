import { request } from "./api.services";

export function registerUser(user) {
  return request("/users", "POST", user);
}

export function loginUser(credentials) {
  return request("/users/login", "POST", credentials);
}

export function assignUserRole(userId, role) {
  return request(`/users/${userId}/role`, "PATCH", { role });
}

export function getUsers() {
  return request("/users");
}

export function getCurrentUser() {
  return request("/users/me");
}
