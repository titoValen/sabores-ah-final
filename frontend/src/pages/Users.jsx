import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { assignUserRole, getUsers } from "../services/auth.services";
import { assignRoleSchema } from "../schemas/auth.schema";
import "../styles/pages/users.css";

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getUsers()
      .then((result) => {
        setUsers(result.users);
        setState("ready");
      })
      .catch((requestError) => {
        setError(requestError.message);
        setState("error");
      });
  }, []);

  async function handleRoleChange(user, role) {
    if (role === user.role) return;

    const parsed = assignRoleSchema.safeParse({ role });
    if (!parsed.success) {
      setMessage(parsed.error.issues.map((issue) => issue.message).join(". "));
      return;
    }

    const confirmed = window.confirm(
      `¿Cambiar el rol de "${user.name}" a "${role}"?`,
    );
    if (!confirmed) return;

    setPendingId(user._id);
    setMessage("");
    try {
      const result = await assignUserRole(user._id, parsed.data.role);
      setUsers((currentUsers) =>
        currentUsers.map((item) =>
          item._id === result.user._id ? result.user : item,
        ),
      );
      setMessage(`Rol actualizado: ${result.user.name} ahora es ${role}.`);
    } catch (requestError) {
      setMessage(requestError.message);
    } finally {
      setPendingId("");
    }
  }

  return (
    <main className="page-shell">
      <section className="intro compact-intro">
        <Link className="back-link" to="/">
          &larr; Volver al menú
        </Link>
        <p className="eyebrow">Administración</p>
        <h1>Usuarios</h1>
        <p>Asigná roles de usuario o administrador.</p>
      </section>

      {state === "loading" && <p className="empty-state">Cargando usuarios...</p>}
      {state === "error" && <p className="empty-state">{error}</p>}
      {state === "ready" && users.length === 0 && (
        <p className="empty-state">Todavía no hay usuarios registrados.</p>
      )}
      {state === "ready" && users.length > 0 && (
        <>
          {message && <p className="users-message">{message}</p>}
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {users.map((listedUser) => {
                  const isCurrentUser = listedUser._id === currentUser?._id;
                  const isPending = pendingId === listedUser._id;
                  return (
                    <tr key={listedUser._id}>
                      <td>{listedUser.name}</td>
                      <td>{listedUser.email}</td>
                      <td>
                        <span className={`role-badge role-${listedUser.role}`}>
                          {listedUser.role}
                        </span>
                      </td>
                      <td>
                        <select
                          aria-label={`Cambiar rol de ${listedUser.name}`}
                          value={listedUser.role}
                          disabled={
                            isPending ||
                            isCurrentUser ||
                            listedUser.role === "superadmin"
                          }
                          onChange={(event) =>
                            handleRoleChange(listedUser, event.target.value)
                          }
                        >
                          {listedUser.role === "superadmin" && (
                            <option value="superadmin">superadmin</option>
                          )}
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
