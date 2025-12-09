import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Link as LinkIcon, Loader2, Wand2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { extractRecipeFromUrl } from '../lib/ai'
import { supabase } from '../lib/supabaseClient'

export default function ImportRecipe() {
    const [url, setUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const { user } = useAuth()
    const navigate = useNavigate()

    const handleImport = async (e) => {
        e.preventDefault()
        if (!url) return

        setLoading(true)
        setError('')

        try {
            // 1. Extract using AI Service
            const recipeData = await extractRecipeFromUrl(url)

            // 2. Save to Supabase
            const { data, error: dbError } = await supabase
                .from('recipes')
                .insert([
                    {
                        ...recipeData,
                        created_by: user?.id,
                        visibility: 'private' // Default to private
                    }
                ])
                .select()

            if (dbError) throw dbError

            // 3. Navigate to result
            if (data && data[0]) {
                navigate(`/recipe/${data[0].id}`)
            }

        } catch (err) {
            console.error(err)
            setError('Failed to import recipe. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-2xl mx-auto p-8">
            <Link to="/vault" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Back to Vault
            </Link>

            <div className="bg-white rounded-2xl p-8 border border-softgrey shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <LinkIcon size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-charcoal">Import from URL</h1>
                        <p className="text-gray-500">Paste a recipe link, and we'll extract the details.</p>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleImport}>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-charcoal mb-2">Recipe URL</label>
                        <input
                            type="url"
                            placeholder="https://www.allrecipes.com/recipe/..."
                            required
                            className="w-full px-4 py-3 border border-softgrey rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-base"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                <span>Extracting goodness...</span>
                            </>
                        ) : (
                            <>
                                <Wand2 size={20} />
                                <span>Import Recipe using AI</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-softgrey text-center">
                    <p className="text-sm text-gray-400">Supported sites: All major recipe blogs and food networks.</p>
                </div>
            </div>
        </div>
    )
}
