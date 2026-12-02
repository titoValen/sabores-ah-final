import { Link, useLocation } from "react-router-dom";
import IconChefs from "../assets/chef.svg";
import { sections } from "../constants/sections";
import { useAuth } from "../context/useAuth";

export default function Header() {
  const { pathname } = useLocation();
  const { user, signOut } = useAuth();

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        Sabores
      </Link>
      <nav className="section-nav" aria-label="Secciones del menú">
        {sections.map((section) => (
          <Link
            className={pathname === `/sections/${section.id}` ? "active" : ""}
            key={section.id}
            to={`/sections/${section.id}`}
          >
            {section.name}
          </Link>
        ))}
        <Link
          className={`nav-chefs ${pathname.startsWith("/chefs") ? "active" : ""}`}
          to="/chefs"
        >
          <img
            className="chef-icon"
            src={IconChefs}
            alt="Ir a chefs"
            width="18"
            height="18"
          />
        </Link>
        {user?.role === "superadmin" && (
          <Link
            className={pathname === "/users" ? "active" : ""}
            to="/users"
          >
            Usuarios
          </Link>
        )}
      </nav>
      <div className="header-account">
        {user ? (
          <>
            <span>{user.name} · {user.role}</span>
            <button
              className="header-account-button"
              type="button"
              onClick={signOut}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link className="header-account-button" to="/login">
              Ingresar
            </Link>
            <Link
              className="header-account-button header-account-button-primary"
              to="/register"
            >
              Registrarme
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
