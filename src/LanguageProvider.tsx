import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { content } from './data/content'
import { LanguageContext } from './languageContext'
import type { Language } from './languageContext'

function getSavedLanguage(): Language {
  const saved = localStorage.getItem('language')
  if (saved === 'en' || saved === 'pt') {
    return saved
  }
  return navigator.language.startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getSavedLanguage)

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = content[language].pageTitle
  }, [language])

  function toggleLanguage() {
    setLanguage(language === 'pt' ? 'en' : 'pt')
  }

  return (
    <LanguageContext.Provider value={{ language, text: content[language], toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}
