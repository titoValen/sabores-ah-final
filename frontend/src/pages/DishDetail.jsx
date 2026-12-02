import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteDish, getDishById } from "../services/dishes.services";
import { getChefById } from "../services/chefs.services";
import { PRIVILEGED_ROLES } from "../constants/auth";
import { useAuth } from "../context/useAuth";
import "../styles/pages/dish-detail.css";

const priceFormatter = new Intl.NumberFormat("es-AR");

export default function DishDetail() {
  const { user } = useAuth();
  const canManageMenu = PRIVILEGED_ROLES.includes(user?.role);
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);
  const [chef, setChef] = useState(null);
  const [chefError, setChefError] = useState("");
  const [state, setState] = useState("loading");
  const [message, setMessage] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    getDishById(id)
      .then((loadedDish) => {
        setDish(loadedDish);
        setChef(null);
        setChefError("");
        setState("ready");

        if (loadedDish.chefId) {
          getChefById(loadedDish.chefId)
            .then(setChef)
            .catch((error) => {
              if (error.status !== 404) setChefError(error.message);
            });
        }
      })
      .catch((error) => {
        setMessage(error.message);
        setState("error");
      });
  }, [id]);

  async function handleDelete() {
    const confirmed = window.confirm(
      `¿Eliminar "${dish.name}" de la carta? Esta acción no se puede deshacer.`,
    );
    if (!confirmed) return;

    setIsDeleting(true);
    setMessage("Eliminando plato...");

    try {
      await deleteDish(id);
      navigate("/");
    } catch (error) {
      setMessage(error.message);
      setIsDeleting(false);
    }
  }

  if (state === "loading") {
    return (
      <main className="page-shell">
        <p className="empty-state">Cargando plato...</p>
      </main>
    );
  }

  if (state === "error") {
    return (
      <main className="page-shell">
        <p className="empty-state">{message}</p>
        <Link className="button-secondary" to="/">
          Volver al menú
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <Link className="back-link" to="/">
        &larr; Volver al menú
      </Link>
      <article className="dish-detail">
        <img src={dish.image} alt={dish.name} />
        <div className="dish-detail-content">
          <p className="eyebrow">
            {dish.section} / {dish.typeOfDish}
          </p>
          <h1>{dish.name}</h1>
          <p className="detail-description">{dish.description}</p>
          <p className="detail-price">
            ${priceFormatter.format(Number(dish.price))}
          </p>
          <p className="vegetarian">
            {dish.vegetarian ? "Opción vegetariana" : "Preparación de la casa"}
          </p>
          {chef && (
            <p className="dish-chef">
              Preparado por{" "}
              <Link to={`/chefs/${chef._id}`}>{chef.name}</Link>
            </p>
          )}
          {chefError && (
            <p className="form-message is-error">
              No se pudo cargar el chef asociado: {chefError}
            </p>
          )}
          {message && <p className="form-message is-error">{message}</p>}
          {canManageMenu && (
            <div className="dish-actions">
              <Link className="button-primary" to={`/dishes/${dish._id}/edit`}>
                Editar plato
              </Link>
              <button
                className="button-danger"
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Eliminando..." : "Eliminar plato"}
              </button>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
