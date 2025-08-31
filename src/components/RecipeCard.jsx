import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function RecipeCard({ meal }) {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((fav) => fav.idMeal === meal.idMeal);

  return (
    <div className="bg-white shadow rounded-xl overflow-hidden">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold">{meal.strMeal}</h2>
        <p className="text-sm text-gray-500">{meal.strCategory}</p>
        <div className="flex justify-between items-center mt-2">
          <Link
            to={`/recipe/${meal.idMeal}`}
            className="text-indigo-600 hover:underline"
          >
            View Details →
          </Link>
          <button
            onClick={() =>
              isFavorite ? removeFavorite(meal.idMeal) : addFavorite(meal)
            }
            className="text-red-500 text-xl"
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
