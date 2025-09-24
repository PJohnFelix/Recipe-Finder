import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Clock, Users, ChefHat, Utensils } from 'lucide-react';

interface AIRecipeGeneratorProps {
  onBack: () => void;
}

interface GeneratedRecipe {
  name: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
}

const AIRecipeGenerator: React.FC<AIRecipeGeneratorProps> = ({ onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<GeneratedRecipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateRecipe = async () => {
    if (!prompt.trim()) {
      setError('Please enter ingredients or recipe preferences');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Simulate AI recipe generation with realistic data
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a recipe based on the prompt
      const recipe = generateMockRecipe(prompt);
      setGeneratedRecipe(recipe);
    } catch (err) {
      setError('Failed to generate recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateMockRecipe = (userPrompt: string): GeneratedRecipe => {
    const lowerPrompt = userPrompt.toLowerCase();
    
    // Indian recipe templates
    if (lowerPrompt.includes('indian') || lowerPrompt.includes('curry') || lowerPrompt.includes('spice')) {
      return {
        name: 'AI-Generated Spiced Chicken Curry',
        description: 'A fragrant and flavorful chicken curry with aromatic spices, perfect for a comforting meal.',
        prepTime: '20 minutes',
        cookTime: '35 minutes',
        servings: '4-6',
        difficulty: 'Medium',
        ingredients: [
          '2 lbs chicken, cut into pieces',
          '2 large onions, finely chopped',
          '4 cloves garlic, minced',
          '1 inch ginger, grated',
          '2 tomatoes, chopped',
          '1 tsp cumin seeds',
          '1 tsp coriander seeds',
          '1 tsp turmeric powder',
          '2 tsp garam masala',
          '1 tsp red chili powder',
          '1 cup coconut milk',
          '2 tbsp vegetable oil',
          'Salt to taste',
          'Fresh cilantro for garnish'
        ],
        instructions: [
          'Heat oil in a large pan over medium heat. Add cumin and coriander seeds, let them splutter.',
          'Add chopped onions and sauté until golden brown, about 8-10 minutes.',
          'Add minced garlic and grated ginger, cook for 2 minutes until fragrant.',
          'Add chopped tomatoes, turmeric, garam masala, and chili powder. Cook until tomatoes break down.',
          'Add chicken pieces and cook until they change color on all sides.',
          'Pour in coconut milk and bring to a gentle simmer.',
          'Cover and cook for 20-25 minutes until chicken is tender and cooked through.',
          'Adjust seasoning with salt and garnish with fresh cilantro.',
          'Serve hot with basmati rice or naan bread.'
        ],
        tips: [
          'Toast whole spices before grinding for deeper flavor',
          'Marinate chicken in yogurt and spices for 30 minutes for extra tenderness',
          'Add a splash of cream at the end for richness'
        ]
      };
    }
    
    // Pasta recipe template
    if (lowerPrompt.includes('pasta') || lowerPrompt.includes('italian')) {
      return {
        name: 'AI-Generated Creamy Garlic Pasta',
        description: 'A rich and creamy pasta dish with roasted garlic and fresh herbs.',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        servings: '4',
        difficulty: 'Easy',
        ingredients: [
          '1 lb pasta (penne or fettuccine)',
          '6 cloves garlic, minced',
          '1 cup heavy cream',
          '1/2 cup parmesan cheese, grated',
          '3 tbsp butter',
          '2 tbsp olive oil',
          '1/4 cup fresh parsley, chopped',
          'Salt and pepper to taste',
          'Red pepper flakes (optional)'
        ],
        instructions: [
          'Cook pasta according to package directions until al dente. Reserve 1 cup pasta water.',
          'In a large skillet, heat olive oil and butter over medium heat.',
          'Add minced garlic and cook until fragrant, about 1-2 minutes.',
          'Pour in heavy cream and bring to a gentle simmer.',
          'Add cooked pasta to the skillet and toss to combine.',
          'Add parmesan cheese and toss until melted and creamy.',
          'Add pasta water if needed to achieve desired consistency.',
          'Season with salt, pepper, and red pepper flakes.',
          'Garnish with fresh parsley and serve immediately.'
        ],
        tips: [
          'Don\'t let the garlic burn or it will become bitter',
          'Save some pasta water - the starch helps bind the sauce',
          'Serve immediately while hot for best texture'
        ]
      };
    }
    
    // Default healthy recipe
    return {
      name: 'AI-Generated Healthy Bowl',
      description: 'A nutritious and colorful bowl packed with fresh ingredients and bold flavors.',
      prepTime: '15 minutes',
      cookTime: '25 minutes',
      servings: '2-3',
      difficulty: 'Easy',
      ingredients: [
        '1 cup quinoa',
        '2 cups vegetable broth',
        '1 avocado, sliced',
        '1 cup cherry tomatoes, halved',
        '1 cucumber, diced',
        '1/2 red onion, thinly sliced',
        '1/4 cup pumpkin seeds',
        '2 tbsp olive oil',
        '1 lemon, juiced',
        '2 tbsp tahini',
        '1 tsp honey',
        'Salt and pepper to taste',
        'Fresh herbs (mint, parsley)'
      ],
      instructions: [
        'Rinse quinoa and cook in vegetable broth until fluffy, about 15 minutes.',
        'While quinoa cooks, prepare all vegetables and set aside.',
        'Make dressing by whisking together olive oil, lemon juice, tahini, and honey.',
        'Season dressing with salt and pepper to taste.',
        'Fluff cooked quinoa with a fork and let cool slightly.',
        'Divide quinoa between bowls as the base.',
        'Arrange avocado, tomatoes, cucumber, and onion on top.',
        'Drizzle with tahini dressing and sprinkle with pumpkin seeds.',
        'Garnish with fresh herbs and serve immediately.'
      ],
      tips: [
        'Toast pumpkin seeds for extra crunch and flavor',
        'Make extra dressing - it keeps well in the fridge',
        'Add protein like grilled chicken or chickpeas for a complete meal'
      ]
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Recipes
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">AI Recipe Generator</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tell me what ingredients you have or what type of dish you're craving, and I'll create a custom recipe just for you!
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="space-y-4">
            <label htmlFor="prompt" className="block text-lg font-semibold text-gray-900">
              What would you like to cook?
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'I have chicken, tomatoes, and spices - make me an Indian curry' or 'I want a healthy pasta dish'"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-200 resize-none"
              disabled={loading}
            />
            <button
              onClick={generateRecipe}
              disabled={loading || !prompt.trim()}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Generating Recipe...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Recipe
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Generated Recipe */}
        {generatedRecipe && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Recipe Header */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-6">
              <h2 className="text-2xl font-bold mb-2">{generatedRecipe.name}</h2>
              <p className="text-purple-100 mb-4">{generatedRecipe.description}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Clock className="w-4 h-4" />
                  <span>Prep: {generatedRecipe.prepTime}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Clock className="w-4 h-4" />
                  <span>Cook: {generatedRecipe.cookTime}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Users className="w-4 h-4" />
                  <span>{generatedRecipe.servings}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <ChefHat className="w-4 h-4" />
                  <span>{generatedRecipe.difficulty}</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Ingredients */}
                <div className="lg:col-span-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Utensils className="w-6 h-6 text-purple-600" />
                    Ingredients
                  </h3>
                  <div className="space-y-2">
                    {generatedRecipe.ingredients.map((ingredient, index) => (
                      <div
                        key={index}
                        className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{ingredient}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div className="lg:col-span-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ChefHat className="w-6 h-6 text-purple-600" />
                    Instructions
                  </h3>
                  <div className="space-y-4">
                    {generatedRecipe.instructions.map((step, index) => (
                      <div
                        key={index}
                        className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{index + 1}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  Pro Tips
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {generatedRecipe.tips.map((tip, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100"
                    >
                      <p className="text-gray-700 text-sm">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AIRecipeGenerator;