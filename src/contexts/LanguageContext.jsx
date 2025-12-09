import React, { createContext, useContext, useState } from 'react'
import { translations } from '../lib/translations'

const LanguageContext = createContext()

export function useLanguage() {
    return useContext(LanguageContext)
}

export function LanguageProvider({ children }) {
    const [locale, setLocale] = useState('en')

    const t = (key) => {
        return translations[locale][key] || key
    }

    const toggleLanguage = () => {
        setLocale(prev => prev === 'en' ? 'hi' : 'en')
    }

    return (
        <LanguageContext.Provider value={{ locale, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}
