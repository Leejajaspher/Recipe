import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

// Search meals by name
export const searchMeals = async (query) => {
  try {
    const res = await axios.get(`${API_URL}/search.php?s=${query}`);
    return res.data.meals;
  } catch (error) {
    console.error("Error fetching meals:", error);
    return [];
  }
};

// Get meal by ID
export const getMealById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/lookup.php?i=${id}`);
    return res.data.meals[0];
  } catch (error) {
    console.error("Error fetching meal details:", error);
    return null;
  }
};

// Get list of categories
export const getCategories = async () => {
  try {
    const res = await axios.get(`${API_URL}/list.php?c=list`);
    return res.data.meals;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

// Get list of ingredients
export const getIngredients = async () => {
  try {
    const res = await axios.get(`${API_URL}/list.php?i=list`);
    return res.data.meals;
  } catch (error) {
    console.error("Error fetching ingredients:", error);
    return [];
  }
};

// Filter by category
export const filterByCategory = async (category) => {
  try {
    const res = await axios.get(`${API_URL}/filter.php?c=${category}`);
    return res.data.meals;
  } catch (error) {
    console.error("Error filtering by category:", error);
    return [];
  }
};

// Filter by ingredient
export const filterByIngredient = async (ingredient) => {
  try {
    const res = await axios.get(`${API_URL}/filter.php?i=${ingredient}`);
    return res.data.meals;
  } catch (error) {
    console.error("Error filtering by ingredient:", error);
    return [];
  }
};

