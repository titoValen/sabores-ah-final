import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { registerSchema } from "../schemas/auth.schema";
import "../styles/pages/auth.css";

const emptyUser = {
  name: "",
  email: "",
  password: "",
  passwordConfirm: "",
};

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState(emptyUser);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setUser((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const parsed = registerSchema.safeParse(user);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0].message);
      return;
    }

    setIsSubmitting(true);
    setMessage("");
    try {
      await signUp(parsed.data);
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="intro compact-intro">
        <p className="eyebrow">Tu cuenta</p>
        <h1>Crear cuenta</h1>
        <p>Registrate para guardar tu sesión como consumidor.</p>
      </section>
      <form className="dish-form auth-form" onSubmit={handleSubmit} noValidate>
        <label className="form-field form-field-full">
          <span>Nombre</span>
          <input
            autoComplete="name"
            name="name"
            value={user.name}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field form-field-full">
          <span>Email</span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            value={user.email}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field form-field-full">
          <span>Contraseña</span>
          <input
            autoComplete="new-password"
            name="password"
            type="password"
            value={user.password}
            onChange={handleChange}
            required
          />
        </label>
        <label className="form-field form-field-full">
          <span>Confirmar contraseña</span>
          <input
            autoComplete="new-password"
            name="passwordConfirm"
            type="password"
            value={user.passwordConfirm}
            onChange={handleChange}
            required
          />
        </label>
        <p className="auth-hint">
          Usá al menos 8 caracteres, con mayúscula, minúscula, número y un
          símbolo (@, _, #, $, %, &amp;, /, (, ) o =).
        </p>
        {message && <p className="form-message is-error">{message}</p>}
        <button className="button-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creando cuenta..." : "Registrarme"}
        </button>
        <p className="auth-switch">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </form>
    </main>
  );
}
