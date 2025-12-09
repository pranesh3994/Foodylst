import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import { Plus, X, Calendar as CalendarIcon, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const MEALS = ['Breakfast', 'Lunch', 'Dinner']

export default function Planner() {
    const { user } = useAuth()
    const { t } = useLanguage()
    const [plan, setPlan] = useState([])
    const [loading, setLoading] = useState(true)
    const [recipes, setRecipes] = useState([])

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedSlot, setSelectedSlot] = useState({ day: null, type: null })
    const [modalSearch, setModalSearch] = useState('')

    useEffect(() => {
        fetchPlan()
        fetchRecipes()
    }, [])

    const fetchPlan = async () => {
        try {
            const { data, error } = await supabase
                .from('weekly_plans')
                .select('*')
                .eq('user_id', user.id)

            if (error) throw error
            setPlan(data || [])
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const fetchRecipes = async () => {
        const { data } = await supabase.from('recipes').select('id, title').eq('created_by', user.id)
        setRecipes(data || [])
    }

    const addToPlan = async (recipe) => {
        try {
            // Optimistic Update
            const newEntry = {
                day_of_week: selectedSlot.day,
                meal_type: selectedSlot.type,
                recipe_id: recipe.id,
                recipe_title: recipe.title
            }

            // Remove existing for this slot if any
            const filteredPlan = plan.filter(p => !(p.day_of_week === selectedSlot.day && p.meal_type === selectedSlot.type))
            setPlan([...filteredPlan, newEntry])
            setIsModalOpen(false)

            // DB Update
            // First delete any existing
            await supabase.from('weekly_plans').delete().match({
                user_id: user.id,
                day_of_week: selectedSlot.day,
                meal_type: selectedSlot.type
            })

            // Insert new
            const { error } = await supabase.from('weekly_plans').insert({
                user_id: user.id,
                ...newEntry
            })

            if (error) throw error
        } catch (err) {
            console.error(err)
            alert("Failed to update plan")
            fetchPlan() // Revert
        }
    }

    const removeFromPlan = async (day, type) => {
        if (!window.confirm("Remove this meal?")) return

        try {
            setPlan(plan.filter(p => !(p.day_of_week === day && p.meal_type === type)))
            await supabase.from('weekly_plans').delete().match({
                user_id: user.id,
                day_of_week: day,
                meal_type: type
            })
        } catch (err) {
            console.error(err)
        }
    }

    const openModal = (day, type) => {
        setSelectedSlot({ day, type })
        setIsModalOpen(true)
    }

    const filteredRecipes = recipes.filter(r => r.title.toLowerCase().includes(modalSearch.toLowerCase()))

    if (loading) return <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <CalendarIcon size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-charcoal">{t('planner.title')}</h1>
                    <p className="text-gray-500">{t('planner.subtitle')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {DAYS.map(day => (
                    <div key={day} className="flex flex-col gap-3 min-w-[150px]">
                        <h3 className="font-bold text-charcoal text-center bg-gray-100 py-2 rounded-lg">{day.substring(0, 3)}</h3>

                        {MEALS.map(meal => {
                            const entry = plan.find(p => p.day_of_week === day && p.meal_type === meal)
                            return (
                                <div key={meal} className="bg-white border border-softgrey rounded-xl p-3 min-h-[100px] flex flex-col relative group hover:border-primary/30 transition-colors">
                                    <span className="text-[10px] uppercase font-bold text-gray-400 mb-2">{meal}</span>

                                    {entry ? (
                                        <div className="flex-1">
                                            <Link to={`/recipe/${entry.recipe_id}`} className="font-medium text-sm text-charcoal line-clamp-2 hover:text-primary hover:underline">
                                                {entry.recipe_title}
                                            </Link>
                                            <button
                                                onClick={() => removeFromPlan(day, meal)}
                                                className="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => openModal(day, meal)}
                                            className="flex-1 w-full border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>

            {/* Recipe Selection Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col">
                        <div className="p-4 border-b border-softgrey flex justify-between items-center">
                            <h3 className="font-bold text-lg">Add {selectedSlot.type} for {selectedSlot.day}</h3>
                            <button onClick={() => setIsModalOpen(false)}><X size={20} /></button>
                        </div>

                        <div className="p-4 border-b border-softgrey">
                            <input
                                autoFocus
                                className="w-full px-4 py-2 border border-softgrey rounded-xl"
                                placeholder="Search your recipes..."
                                value={modalSearch}
                                onChange={(e) => setModalSearch(e.target.value)}
                            />
                        </div>

                        <div className="flex-1 overflow-y-auto p-2">
                            {filteredRecipes.map(recipe => (
                                <button
                                    key={recipe.id}
                                    onClick={() => addToPlan(recipe)}
                                    className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                                >
                                    {recipe.title}
                                </button>
                            ))}
                            {filteredRecipes.length === 0 && (
                                <p className="text-center text-gray-400 py-8">No recipes found.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
