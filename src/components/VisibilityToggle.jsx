import React, { useState } from 'react'
import { Globe, Lock } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

export default function VisibilityToggle({ recipeId, initialVisibility, onUpdate }) {
    const [visibility, setVisibility] = useState(initialVisibility)
    const [loading, setLoading] = useState(false)

    const toggleVisibility = async () => {
        setLoading(true)
        const newVisibility = visibility === 'public' ? 'private' : 'public'

        try {
            const { error } = await supabase
                .from('recipes')
                .update({ visibility: newVisibility })
                .eq('id', recipeId)

            if (error) throw error

            setVisibility(newVisibility)
            if (onUpdate) onUpdate(newVisibility)
        } catch (err) {
            console.error(err)
            alert("Failed to update visibility")
        } finally {
            setLoading(false)
        }
    }

    const isPublic = visibility === 'public'

    return (
        <button
            onClick={toggleVisibility}
            disabled={loading}
            className={`
        px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all
        ${isPublic
                    ? 'bg-accent/10 text-accent hover:bg-accent/20'
                    : 'bg-softgrey text-gray-500 hover:bg-gray-200'
                }
      `}
        >
            {isPublic ? <Globe size={12} /> : <Lock size={12} />}
            {isPublic ? 'PUBLIC' : 'PRIVATE'}
        </button>
    )
}
