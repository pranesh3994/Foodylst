import { supabase } from './supabaseClient'

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

/**
 * Extracts recipe data from a URL using AI (or mock).
 */
export async function extractRecipeFromUrl(url) {
    // 1. If we have a key, we *could* try to call the API (via a proxy to avoid CORS, or direct if permissible)
    // For this demo without a backend proxy, calling Anthropic directly from browser is risky/CORS-prone.
    // So we will simulate the "AI" part with high-fidelity mocks or a specific logic.

    // Simulation delay
    await new Promise(resolve => setTimeout(resolve, 2500))

    return {
        title: "Classic Spaghetti Carbonara",
        ingredients: [
            "400g spaghetti",
            "150g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano, grated",
            "Freshly ground black pepper",
            "Salt"
        ],
        steps: [
            "Bring a large pot of salted water to a boil.",
            "Cook spaghetti until al dente.",
            "Meanwhile, fry pancetta in a large deep skillet until crisp.",
            "Whisk eggs and cheese in a bowl until smooth.",
            "Drain pasta, reserving 1 cup of pasta water.",
            "Toss hot pasta with pancetta fat in the skillet (off heat).",
            "Pour egg mixture over pasta, tossing quickly to create a creamy sauce without scrambling eggs.",
            "Add pasta water as needed for consistency.",
            "Serve with extra cheese and plenty of black pepper."
        ],
        prep_time: 10,
        cook_time: 15,
        servings: 4,
        cuisine_tags: ["Italian"],
        diet_tags: ["Non-Veg"],
        course_tag: "Dinner",
        calories: 650,
        image_url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=1000",
        original_url: url
    }
}

/**
 * Generates recipes based on a list of ingredients.
 */
export async function generateRecipesFromIngredients(ingredients) {
    await new Promise(resolve => setTimeout(resolve, 3000))

    // In a real app, this would call Claude with prompt:
    // "Generate 3 recipes using: ${ingredients.join(', ')}..."

    // Mock response variations based on input length to feel dynamic
    const baseRecipes = [
        {
            title: "Garlic Butter Chicken Skillet",
            ingredients: [...ingredients, "Garlic", "Butter", "Herbs"],
            steps: ["Season chicken.", "Sear in skillet.", "Add garlic and butter.", "Baste until cooked."],
            prep_time: 10,
            cook_time: 20,
            servings: 2,
            cuisine_tags: ["American"],
            diet_tags: ["Non-Veg"],
            image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80"
        },
        {
            title: "Quick Stir-Fry",
            ingredients: [...ingredients, "Soy Sauce", "Ginger", "Rice"],
            steps: ["Chop veggies and protein.", "Stir fry in hot wok.", "Add sauce.", "Serve over rice."],
            prep_time: 15,
            cook_time: 10,
            servings: 2,
            cuisine_tags: ["Asian"],
            diet_tags: ["Healthy"],
            image_url: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80"
        },
        {
            title: "Hearty Roasted Bowl",
            ingredients: [...ingredients, "Olive Oil", "Quinoa", "Lemon"],
            steps: ["Roast ingredients on sheet pan.", "Cook quinoa.", "Assemble bowl and drizzle dressing."],
            prep_time: 10,
            cook_time: 25,
            servings: 1,
            cuisine_tags: ["Modern"],
            diet_tags: ["Gluten-Free"],
            image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80"
        }
    ]

    return baseRecipes
}
