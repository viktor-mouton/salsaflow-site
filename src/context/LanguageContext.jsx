import { createContext, useContext, useState } from 'react'
import en from '../i18n/en'
import no from '../i18n/no'

const translations = { en, no }

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('no')
  const t = translations[lang]
  const toggleLang = () => setLang(l => l === 'en' ? 'no' : 'en')

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
