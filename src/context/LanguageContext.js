import React, { createContext, useContext, useEffect, useState } from 'react';
import { getWebsiteTitle } from '../info/Info';

const LanguageContext = createContext({
    language: 'es',
    setLanguage: () => {},
    toggleLanguage: () => {}
});

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        try {
            const saved = localStorage.getItem('language');
            if (saved === 'en' || saved === 'es') return saved;
        } catch (e) {
            // ignore storage errors
        }
        return 'es';
    });

    useEffect(() => {
        try {
            localStorage.setItem('language', language);
        } catch (e) {
            // ignore storage errors
        }
        document.documentElement.lang = language;
        document.title = getWebsiteTitle(language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
