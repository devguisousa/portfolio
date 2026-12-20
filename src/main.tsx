import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { GlobalStyle } from './GlobalStyle'
import { LanguageProvider } from './LanguageProvider'
import { ThemeProvider } from './ThemeProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <GlobalStyle />
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
