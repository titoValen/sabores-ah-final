import { useEffect, useState } from "react";
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from "../constants/auth";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../services/auth.services";
import { AuthContext } from "./auth-context";

function readSession() {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const storedUser = localStorage.getItem(AUTH_USER_KEY);

  if (!token || !storedUser) return null;

  try {
    return { token, user: JSON.parse(storedUser) };
  } catch {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    return null;
  }
}

function saveSession(session) {
  localStorage.setItem(AUTH_TOKEN_KEY, session.token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(session.user));
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (!token) return;

    getCurrentUser()
      .then((result) => {
        const refreshed = { token, user: result.user };
        saveSession(refreshed);
        setSession(refreshed);
      })
      .catch((error) => {
        if (error.status === 401) {
          localStorage.removeItem(AUTH_TOKEN_KEY);
          localStorage.removeItem(AUTH_USER_KEY);
          setSession(null);
        }
      });
  }, []);

  async function signIn(credentials) {
    const result = await loginUser(credentials);
    saveSession(result);
    setSession(result);
    return result.user;
  }

  async function signUp(user) {
    const result = await registerUser(user);
    saveSession(result);
    setSession(result);
    return result.user;
  }

  function signOut() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setSession(null);
  }

  const value = {
    user: session?.user ?? null,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
