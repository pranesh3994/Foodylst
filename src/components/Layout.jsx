import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Home, ChefHat, Info, LogOut, Flame, Sparkles, Calendar, Languages } from 'lucide-react'
import { cn } from '../lib/utils'
import { useLanguage } from '../contexts/LanguageContext'

export default function Layout() {
    const location = useLocation()
    const { t, toggleLanguage, locale } = useLanguage()

    const navItems = [
        { label: t('nav.home'), icon: Home, path: '/' },
        { label: t('nav.vault'), icon: ChefHat, path: '/vault' },
        { label: t('nav.generate'), icon: Sparkles, path: '/generate' },
        { label: t('nav.planner'), icon: Calendar, path: '/planner' },
        { label: t('nav.feed'), icon: Flame, path: '/feed' },
    ]

    return (
        <div className="min-h-screen bg-softgrey/30 flex text-charcoal font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-softgrey hidden md:flex flex-col h-screen sticky top-0">
                <div className="p-6 border-b border-softgrey flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                        <Flame size={24} fill="currentColor" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold tracking-tight text-primary leading-none">FOODLYST</span>
                        <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">AI Kitchen</span>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                                    isActive
                                        ? "bg-primary/10 text-primary shadow-sm"
                                        : "text-gray-600 hover:bg-softgrey/50 hover:text-charcoal"
                                )}
                            >
                                <item.icon size={20} className={isActive ? "stroke-[2.5px]" : "stroke-[2px]"} />
                                {item.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-softgrey space-y-2">
                    <button
                        onClick={toggleLanguage}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-600 hover:bg-softgrey/50 hover:text-charcoal transition-colors group"
                    >
                        <Languages size={20} className="group-hover:text-primary transition-colors" />
                        <span className="font-medium flex-1 text-left">{locale === 'en' ? 'English' : 'हिंदी'}</span>
                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-500 font-bold">{locale.toUpperCase()}</span>
                    </button>

                    <Link to="/profile" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-600 hover:bg-softgrey/50 hover:text-charcoal transition-colors">
                        <Info size={20} />
                        <span className="font-medium">{t('nav.settings')}</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    )
}
