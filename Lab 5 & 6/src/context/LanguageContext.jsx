/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  function toggleLanguage() {
    setLanguage(language === 'en' ? 'ar' : 'en')
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguage() {
  return useContext(LanguageContext)
}

export { LanguageContext, LanguageProvider, useLanguage }
