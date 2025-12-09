import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'
import RecipeCard from '../components/RecipeCard'

export default function Vault() {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const { user } = useAuth()

    useEffect(() => {
        if (user) {
            fetchRecipes()
        }
    }, [user])

    const fetchRecipes = async () => {
        try {
            const { data, error } = await supabase
                .from('recipes')
                .select('*')
                .eq('created_by', user.id)
                .order('created_at', { ascending: false })

            if (error) throw error
            setRecipes(data || [])
        } catch (error) {
            console.error('Error loading vault:', error.message)
        } finally {
            setLoading(false)
        }
    }

    const filteredRecipes = recipes.filter(r =>
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.ingredients?.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        )
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-charcoal">My Vault</h1>
                    <p className="text-gray-500 mt-1">Found {recipes.length} delicious recipes</p>
                </div>

                <div className="flex gap-3">
                    <Link
                        to="/import"
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                        <Plus size={20} />
                        <span>Add Recipe</span>
                    </Link>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder="Search recipes, ingredients..."
                    className="w-full pl-10 pr-4 py-3 border border-softgrey rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Grid */}
            {filteredRecipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredRecipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Search size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-charcoal mb-2">No recipes found</h3>
                    <p className="text-gray-500 mb-6">Try searching for something else, or add a new recipe.</p>
                    <Link
                        to="/import"
                        className="text-primary font-medium hover:underline"
                    >
                        Import a recipe now
                    </Link>
                </div>
            )}
        </div>
    )
}
