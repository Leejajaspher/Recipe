import { useState, useEffect } from "react";
import {
  searchMeals,
  getCategories,
  getIngredients,
  filterByCategory,
  filterByIngredient,
} from "../api";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import FilterBar from "../components/FilterBar";

function Home() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [selectedCategory, setCategory] = useState("");
  const [selectedIngredient, setIngredient] = useState("");

  // Fetch categories & ingredients at start
  useEffect(() => {
    const fetchFilters = async () => {
      const cats = await getCategories();
      const ings = await getIngredients();
      setCategories(cats || []);
      setIngredients(ings || []);
    };
    fetchFilters();
  }, []);

  // Fetch meals whenever search/category/ingredient changes
  useEffect(() => {
    const fetchMeals = async () => {
      let data = [];

      if (search.trim() !== "") {
        data = await searchMeals(search);
      } else if (selectedCategory) {
        data = await filterByCategory(selectedCategory);
      } else if (selectedIngredient) {
        data = await filterByIngredient(selectedIngredient);
      } else {
        data = await searchMeals("a"); // default
      }

      setMeals(data || []);
    };
    fetchMeals();
  }, [search, selectedCategory, selectedIngredient]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar
        categories={categories}
        ingredients={ingredients}
        selectedCategory={selectedCategory}
        setCategory={setCategory}
        selectedIngredient={selectedIngredient}
        setIngredient={setIngredient}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {meals.length > 0 ? (
          meals.map((meal) => <RecipeCard key={meal.idMeal} meal={meal} />)
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No recipes found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Home;
