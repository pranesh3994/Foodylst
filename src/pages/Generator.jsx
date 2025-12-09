import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ChefHat, Plus, X, Sparkles, Loader2, Save } from 'lucide-react'
import { generateRecipesFromIngredients } from '../lib/ai'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

export default function Generator() {
    const [ingredients, setIngredients] = useState([])
    const [currentInput, setCurrentInput] = useState('')
    const [generatedRecipes, setGeneratedRecipes] = useState([])
    const [loading, setLoading] = useState(false)
    const { user } = useAuth()
    const navigate = useNavigate()

    const addIngredient = (e) => {
        e.preventDefault()
        if (currentInput.trim()) {
            setIngredients([...ingredients, currentInput.trim()])
            setCurrentInput('')
        }
    }

    const removeIngredient = (index) => {
        setIngredients(ingredients.filter((_, i) => i !== index))
    }

    const handleGenerate = async () => {
        if (ingredients.length === 0) return
        setLoading(true)
        setGeneratedRecipes([])

        try {
            const results = await generateRecipesFromIngredients(ingredients)
            setGeneratedRecipes(results)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const saveRecipe = async (recipe) => {
        try {
            const { data, error } = await supabase
                .from('recipes')
                .insert([{
                    ...recipe,
                    created_by: user.id
                }])
                .select()

            if (error) throw error
            alert('Recipe saved to vault!')
        } catch (err) {
            console.error(err)
            alert('Failed to save recipe')
        }
    }

    return (
        <div className="max-w-5xl mx-auto p-8">
            <Link to="/vault" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Back to Vault
            </Link>

            <div className="grid md:grid-cols-[350px_1fr] gap-8">
                {/* Input Column */}
                <div>
                    <div className="bg-white rounded-2xl p-6 border border-softgrey shadow-sm sticky top-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <ChefHat size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-charcoal">Ingredients</h2>
                        </div>

                        <form onSubmit={addIngredient} className="relative mb-4">
                            <input
                                type="text"
                                placeholder="Add ingredient (e.g., Chicken)"
                                className="w-full pl-4 pr-12 py-3 border border-softgrey rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                                value={currentInput}
                                onChange={(e) => setCurrentInput(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-softgrey/50 hover:bg-primary hover:text-white rounded-lg transition-colors text-charcoal"
                            >
                                <Plus size={18} />
                            </button>
                        </form>

                        <div className="flex flex-wrap gap-2 mb-6 min-h-[50px]">
                            {ingredients.map((ing, idx) => (
                                <span key={idx} className="bg-gray-100 text-charcoal px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 group">
                                    {ing}
                                    <button onClick={() => removeIngredient(idx)} className="text-gray-400 hover:text-red-500">
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                            {ingredients.length === 0 && (
                                <p className="text-sm text-gray-400 italic">No ingredients added yet.</p>
                            )}
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={ingredients.length === 0 || loading}
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                            Generate Recipes
                        </button>
                    </div>
                </div>

                {/* Results Column */}
                <div>
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-charcoal mb-2">Recipe Ideas</h1>
                        <p className="text-gray-500">
                            {loading
                                ? "Our AI Chef is brainstorming..."
                                : generatedRecipes.length > 0
                                    ? `Found ${generatedRecipes.length} recipes based on your ingredients.`
                                    : "Add ingredients and hit generate to see magic happen."}
                        </p>
                    </div>

                    <div className="space-y-6">
                        {generatedRecipes.map((recipe, idx) => (
                            <div key={idx} className="bg-white rounded-2xl border border-softgrey p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                                <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0">
                                    <img src={recipe.image_url} alt={recipe.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-charcoal">{recipe.title}</h3>
                                        <div className="flex gap-2">
                                            {recipe.cuisine_tags?.map(tag => (
                                                <span key={tag} className="text-[10px] uppercase font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">{tag}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                        Uses: {recipe.ingredients.join(', ')}
                                    </p>

                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                                            <span className="block text-xs text-gray-400 uppercase font-bold">Prep</span>
                                            <span className="font-medium">{recipe.prep_time}m</span>
                                        </div>
                                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                                            <span className="block text-xs text-gray-400 uppercase font-bold">Cook</span>
                                            <span className="font-medium">{recipe.cook_time}m</span>
                                        </div>
                                        <div className="text-center p-2 bg-gray-50 rounded-lg">
                                            <span className="block text-xs text-gray-400 uppercase font-bold">Low Cal</span>
                                            <span className="font-medium">No</span>
                                        </div>
                                    </div>

                                    <div className="mt-auto flex gap-3">
                                        <button
                                            onClick={() => saveRecipe(recipe)}
                                            className="flex-1 bg-charcoal text-white py-2.5 rounded-xl font-medium hover:bg-black transition-colors flex items-center justify-center gap-2"
                                        >
                                            <Save size={18} />
                                            Save to Vault
                                        </button>
                                        {/* View Details could open a modal or expand, simpler here to just save first */}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
