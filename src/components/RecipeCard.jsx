import React from 'react'
import { Clock, Users, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }) {
    const {
        id,
        title,
        prep_time,
        cook_time,
        servings,
        image_url,
        cuisine_tags,
        diet_tags
    } = recipe

    const totalTime = (prep_time || 0) + (cook_time || 0)

    return (
        <Link to={`/recipe/${id}`} className="group block">
            <div className="bg-white rounded-xl overflow-hidden border border-softgrey shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                {/* Image Area */}
                <div className="relative aspect-video overflow-hidden bg-gray-100">
                    {image_url ? (
                        <img
                            src={image_url}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
                            <span className="text-sm">No Image</span>
                        </div>
                    )}
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
                        <Heart size={16} className="text-gray-400 hover:text-secondary group-hover:text-secondary transition-colors" />
                    </div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex flex-col flex-1">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-2">
                        {cuisine_tags?.slice(0, 1).map(tag => (
                            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                        {diet_tags?.slice(0, 1).map(tag => (
                            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h3 className="font-bold text-charcoal text-lg mb-1 leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                        {title}
                    </h3>

                    <div className="mt-auto pt-4 flex items-center text-gray-500 text-sm gap-4">
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            <span>{totalTime > 0 ? `${totalTime} min` : 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Users size={14} />
                            <span>{servings || '-'} ppl</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
