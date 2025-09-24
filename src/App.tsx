import React, { useState, useEffect } from 'react';
import { Search, Shuffle, ArrowLeft, Clock, Users, MapPin, Sparkles } from 'lucide-react';
import SearchBar from './components/SearchBar';
import RecipeCard from './components/RecipeCard';
import RecipeDetails from './components/RecipeDetails';
import AIRecipeGenerator from './components/AIRecipeGenerator';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strYoutube?: string;
  [key: string]: string | undefined;
}

function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAIGenerator, setShowAIGenerator] = useState(false);

  // Fetch recipes from TheMealDB API
  const fetchRecipes = async (query: string) => {

    setLoading(true);
    setError('');
    try {
      if (!query.trim()) {
        // Load default recipes when search is empty
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken');
        const data = await response.json();
        setRecipes(data.meals?.slice(0, 8) || []);
        setSearchQuery('');
      } else {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
        const data = await response.json();
        setRecipes(data.meals || []);
        setSearchQuery(query);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Indian recipes
  const fetchIndianRecipes = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian');
      const data = await response.json();
      setRecipes(data.meals || []);
      setSearchQuery('Indian cuisine');
    } catch (err) {
      setError('Failed to fetch Indian recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch random recipe
  const fetchRandomRecipe = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      const data = await response.json();
      if (data.meals && data.meals[0]) {
        setSelectedRecipe(data.meals[0]);
      }
    } catch (err) {
      setError('Failed to fetch random recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load initial random recipes
  useEffect(() => {
    const loadInitialRecipes = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken');
        const data = await response.json();
        setRecipes(data.meals?.slice(0, 8) || []);
      } catch (err) {
        setError('Failed to load recipes.');
      } finally {
        setLoading(false);
      }
    };
    
    loadInitialRecipes();
  }, []);

  const handleSearch = (query: string) => {
    fetchRecipes(query);
  };

  const handleRecipeSelect = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBackToList = () => {
    setSelectedRecipe(null);
    setShowAIGenerator(false);
  };

  const handleShowAIGenerator = () => {
    setShowAIGenerator(true);
    setSelectedRecipe(null);
  };

  const handleBackFromAI = () => {
    setShowAIGenerator(false);
  };

  if (selectedRecipe) {
    return (
      <RecipeDetails 
        recipe={selectedRecipe} 
        onBack={handleBackToList}
      />
    );
  }

  if (showAIGenerator) {
    return (
      <AIRecipeGenerator onBack={handleBackFromAI} />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Recipe Finder</h1>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <SearchBar onSearch={handleSearch} loading={loading} />
              <div className="flex gap-2">
                <button
                  onClick={fetchIndianRecipes}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                >
                  <MapPin className="w-4 h-4" />
                  Indian Dishes
                </button>
                <button
                  onClick={fetchRandomRecipe}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                >
                  <Shuffle className="w-4 h-4" />
                  Random
                </button>
                <button
                  onClick={handleShowAIGenerator}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  AI Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        )}

        {!loading && recipes.length === 0 && searchQuery && (
          <div className="text-center py-16">
            <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No recipes found</h3>
            <p className="text-gray-600">Try searching for a different ingredient or recipe name.</p>
          </div>
        )}

        {!loading && recipes.length === 0 && !searchQuery && (
          <div className="text-center py-16">
            <div className="p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Discover Amazing Recipes</h3>
            <p className="text-gray-600">Search for recipes by ingredient or name, or try a random recipe!</p>
          </div>
        )}

        {!loading && recipes.length > 0 && (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {searchQuery ? `Results for "${searchQuery}"` : 'Featured Recipes'}
              </h2>
              <p className="text-gray-600 mt-1">
                {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} found
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  onClick={() => handleRecipeSelect(recipe)}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;