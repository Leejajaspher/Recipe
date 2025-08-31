import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">❤️ My Favorite Recipes</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {favorites.length > 0 ? (
          favorites.map((meal) => <RecipeCard key={meal.idMeal} meal={meal} />)
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No favorites added yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default Favorites;
