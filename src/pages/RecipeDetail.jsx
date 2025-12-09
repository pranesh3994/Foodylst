import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Flame, Share2, Printer, Edit2, CheckSquare, Square } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'
import VisibilityToggle from '../components/VisibilityToggle'

export default function RecipeDetail() {
    const { id } = useParams()
    const { user } = useAuth()
    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(true)
    const [checkedIngredients, setCheckedIngredients] = useState({})

    useEffect(() => {
        fetchRecipe()
    }, [id])

    const fetchRecipe = async () => {
        try {
            const { data, error } = await supabase
                .from('recipes')
                .select('*')
                .eq('id', id)
                .single()

            if (error) throw error
            setRecipe(data)
        } catch (error) {
            console.error('Error fetching recipe:', error)
        } finally {
            setLoading(false)
        }
    }

    const toggleIngredient = (idx) => {
        setCheckedIngredients(prev => ({
            ...prev,
            [idx]: !prev[idx]
        }))
    }

    if (loading) return <div className="p-8 text-center">Loading tasty details...</div>
    if (!recipe) return <div className="p-8 text-center text-red-500">Recipe not found!</div>

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Header */}
            <div className="relative h-[400px] w-full group">
                <img
                    src={recipe.image_url || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80'}
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                    <Link to="/vault" className="absolute top-8 left-8 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/30 transition-colors">
                        <ArrowLeft className="text-white" />
                    </Link>

                    <div className="max-w-4xl mx-auto w-full">
                        <div className="flex gap-2 mb-4">
                            {recipe.cuisine_tags?.map(tag => (
                                <span key={tag} className="bg-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{tag}</span>
                            ))}
                            {recipe.diet_tags?.map(tag => (
                                <span key={tag} className="bg-accent px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{tag}</span>
                            ))}

                            {user && recipe.created_by === user.id && (
                                <VisibilityToggle
                                    recipeId={recipe.id}
                                    initialVisibility={recipe.visibility}
                                />
                            )}
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold mb-6 font-headings leading-tight">{recipe.title}</h1>

                        <div className="flex flex-wrap items-center gap-8 text-sm md:text-base font-medium">
                            <div className="flex items-center gap-2">
                                <Clock className="text-primary" />
                                <span>Prep: {recipe.prep_time}m</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Flame className="text-primary" />
                                <span>Cook: {recipe.cook_time}m</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="text-primary" />
                                <span>Serves: {recipe.servings}</span>
                            </div>
                            {recipe.calories && (
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center text-[10px] text-primary font-bold">C</div>
                                    <span>~{recipe.calories} kcal</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-8 grid md:grid-cols-[1fr_350px] gap-12">
                {/* Left Column: Instructions */}
                <div>
                    <h2 className="text-2xl font-bold text-charcoal mb-6 flex items-center gap-2">
                        <div className="w-8 h-1 bg-primary rounded-full"></div>
                        Instructions
                    </h2>
                    <div className="space-y-8">
                        {recipe.steps?.map((step, idx) => (
                            <div key={idx} className="flex gap-4 group">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-softgrey text-charcoal font-bold flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    {idx + 1}
                                </div>
                                <p className="text-gray-700 leading-relaxed pt-1 text-lg">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Ingredients */}
                <div className="bg-softgrey/20 p-8 rounded-2xl h-fit sticky top-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-charcoal">Ingredients</h2>
                        <span className="text-sm text-gray-500">{recipe.ingredients?.length} items</span>
                    </div>

                    <div className="space-y-3">
                        {recipe.ingredients?.map((ingredient, idx) => {
                            const checked = checkedIngredients[idx]
                            return (
                                <div
                                    key={idx}
                                    onClick={() => toggleIngredient(idx)}
                                    className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all ${checked ? 'opacity-50' : 'hover:bg-white'}`}
                                >
                                    {checked ? (
                                        <CheckSquare size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                    ) : (
                                        <Square size={20} className="text-gray-400 flex-shrink-0 mt-0.5" />
                                    )}
                                    <span className={`${checked ? 'line-through text-gray-500' : 'text-charcoal'}`}>
                                        {ingredient}
                                    </span>
                                </div>
                            )
                        })}
                    </div>

                    <div className="mt-8 pt-6 border-t border-softgrey flex gap-2">
                        <button className="flex-1 py-2.5 flex items-center justify-center gap-2 bg-white border border-softgrey rounded-xl font-medium text-charcoal hover:bg-gray-50 transition-colors">
                            <Share2 size={18} />
                            Share
                        </button>
                        <button className="px-3 py-2.5 bg-white border border-softgrey rounded-xl text-charcoal hover:bg-gray-50 transition-colors">
                            <Printer size={18} />
                        </button>
                        {/* Owner actions would go here */}
                        {user && recipe.created_by === user.id && (
                            <button className="px-3 py-2.5 bg-white border border-softgrey rounded-xl text-charcoal hover:bg-gray-50 transition-colors">
                                <Edit2 size={18} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
