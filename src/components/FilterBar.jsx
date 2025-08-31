function FilterBar({ categories, ingredients, selectedCategory, setCategory, selectedIngredient, setIngredient }) {
  return (
    <div className="flex flex-wrap gap-4 justify-center mb-6">
      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.strCategory} value={cat.strCategory}>
            {cat.strCategory}
          </option>
        ))}
      </select>

      {/* Ingredient Filter */}
      <select
        value={selectedIngredient}
        onChange={(e) => setIngredient(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="">All Ingredients</option>
        {ingredients.slice(0, 30).map((ing) => ( // limit to 30 for UI simplicity
          <option key={ing.strIngredient} value={ing.strIngredient}>
            {ing.strIngredient}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;
