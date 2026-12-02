import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DishCard from "../components/DishCard";
import { getChefById, getChefDishes } from "../services/chefs.services";
import "../styles/pages/chef-detail.css";

export default function ChefDetail() {
  const { id } = useParams();
  const [chef, setChef] = useState(null);
  const [dishes, setDishes] = useState([]);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getChefById(id), getChefDishes(id)])
      .then(([loadedChef, loadedDishes]) => {
        setChef(loadedChef);
        setDishes(loadedDishes);
        setState("ready");
      })
      .catch((requestError) => {
        setError(requestError.message);
        setState("error");
      });
  }, [id]);

  if (state === "loading") {
    return (
      <main className="page-shell">
        <p className="empty-state">Cargando chef...</p>
      </main>
    );
  }

  if (state === "error") {
    return (
      <main className="page-shell">
        <p className="empty-state">{error}</p>
        <Link className="button-secondary" to="/chefs">
          Volver a chefs
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <Link className="back-link" to="/chefs">
        &larr; Volver a chefs
      </Link>
      <article className="chef-profile">
        <img src={chef.photo} alt={chef.name} />
        <div className="chef-profile-content">
          <p className="eyebrow">Nuestro equipo</p>
          <h1>{chef.name}</h1>
          <p>{chef.description}</p>
        </div>
      </article>

      <section className="chef-dishes">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Su cocina</p>
            <h2>Platos de {chef.name}</h2>
          </div>
          <span className="result-count">{dishes.length} platos</span>
        </div>
        {dishes.length === 0 ? (
          <p className="empty-state">
            Este chef todavía no tiene platos asociados.
          </p>
        ) : (
          <div className="dish-grid">
            {dishes.map((dish) => (
              <DishCard key={String(dish._id)} dish={dish} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
