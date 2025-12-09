import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import RecipeCard from '../components/RecipeCard'
import { Flame, Loader2 } from 'lucide-react'

export default function Feed() {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPublicRecipes()
    }, [])

    const fetchPublicRecipes = async () => {
        try {
            // Fetch public recipes
            const { data: recipesData, error } = await supabase
                .from('recipes')
                .select('*')
                .eq('visibility', 'public')
                .order('created_at', { ascending: false })
                .limit(20)

            if (error) throw error

            setRecipes(recipesData || [])
        } catch (error) {
            console.error('Error fetching feed:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return (
        <div className="flex justify-center p-12">
            <Loader2 className="animate-spin text-primary" size={32} />
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto p-8">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Flame size={24} fill="currentColor" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-charcoal">Public Feed</h1>
                    <p className="text-gray-500">Discover what's cooking in the community</p>
                </div>
            </div>

            {recipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {recipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                    <p className="text-lg text-gray-500 font-medium">The feed is quiet...</p>
                    <p className="text-gray-400">Be the first to share a recipe!</p>
                </div>
            )}
        </div>
    )
}
