import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginSchema } from "../schemas/auth.schema";
import { useAuth } from "../context/useAuth";
import "../styles/pages/auth.css";

export default function Login() {
  const { signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const parsed = loginSchema.safeParse(credentials);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0].message);
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      await signIn(parsed.data);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      setMessage(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="intro compact-intro">
        <p className="eyebrow">Tu cuenta</p>
        <h1>Iniciar sesión</h1>
        <p>Ingresá para administrar el menú de Sabores.</p>
      </section>
      <form className="dish-form auth-form" onSubmit={handleSubmit} noValidate>
        <label className="form-field form-field-full">
          <span>Email</span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            value={credentials.email}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field form-field-full">
          <span>Contraseña</span>
          <input
            autoComplete="current-password"
            name="password"
            type="password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
        </label>
        {message && <p className="form-message is-error">{message}</p>}
        <button
          className="button-primary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </button>
        <p className="auth-switch">
          ¿Todavía no tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      </form>
    </main>
  );
}
