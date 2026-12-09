import { createContext, useContext } from 'react'
import { content } from './data/content'

export type Language = 'pt' | 'en'

type LanguageContextValue = {
  language: Language
  text: (typeof content)['pt']
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'pt',
  text: content.pt,
  toggleLanguage: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}
