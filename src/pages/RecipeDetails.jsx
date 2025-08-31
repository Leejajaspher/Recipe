import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { getMealById } from "../api";
import { FavoritesContext } from "../context/FavoritesContext";

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    const fetchMeal = async () => {
      const data = await getMealById(id);
      setMeal(data);
    };
    fetchMeal();
  }, [id]);

  if (!meal) return <p className="p-6">Loading...</p>;

  const isFavorite = favorites.some((fav) => fav.idMeal === meal.idMeal);

  return (
    <div className="p-6">
      <Link to="/" className="text-indigo-600 hover:underline mb-4 block">
        ← Back to Home
      </Link>

      <div className="bg-white shadow-lg rounded-xl p-6 max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">{meal.strMeal}</h1>
          <button
            onClick={() =>
              isFavorite ? removeFavorite(meal.idMeal) : addFavorite(meal)
            }
            className="text-red-500 text-2xl"
          >
            {isFavorite ? "☆" : "★"}
          </button>
        </div>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full rounded-lg mb-4"
        />
        <p className="text-gray-600 mb-4">Category: {meal.strCategory}</p>
        <p className="mb-4 whitespace-pre-line">{meal.strInstructions}</p>

        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 underline"
          >
            ▶ Watch Recipe Video
          </a>
        )}
      </div>
    </div>
  );
}

export default RecipeDetails;
