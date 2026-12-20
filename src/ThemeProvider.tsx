import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { defaultAccent, getOnAccent } from './theme'
import { ThemeContext } from './themeContext'
import type { Time } from './themeContext'

function getSavedAccent() {
  const saved = localStorage.getItem('accent')
  return saved && /^#[0-9a-f]{6}$/i.test(saved) ? saved : defaultAccent
}

function getSavedTime(): Time {
  return localStorage.getItem('time') === 'day' ? 'day' : 'night'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [accent, setAccent] = useState(getSavedAccent)
  const [time, setTime] = useState<Time>(getSavedTime)

  useEffect(() => {
    localStorage.setItem('accent', accent)
    document.documentElement.style.setProperty('--accent', accent)
    document.documentElement.style.setProperty('--on-accent', getOnAccent(accent))
  }, [accent])

  useEffect(() => {
    localStorage.setItem('time', time)
    document.documentElement.dataset.time = time
  }, [time])

  function toggleTime() {
    setTime(time === 'night' ? 'day' : 'night')
  }

  return <ThemeContext.Provider value={{ accent, setAccent, time, toggleTime }}>{children}</ThemeContext.Provider>
}
