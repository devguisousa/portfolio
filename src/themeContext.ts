import { createContext, useContext } from 'react'
import { defaultAccent } from './theme'

export type Time = 'night' | 'day'

type ThemeContextValue = {
  accent: string
  setAccent: (color: string) => void
  time: Time
  toggleTime: () => void
}

export const ThemeContext = createContext<ThemeContextValue>({
  accent: defaultAccent,
  setAccent: () => {},
  time: 'night',
  toggleTime: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}
