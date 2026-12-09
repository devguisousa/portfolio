import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { GlobalStyle } from './GlobalStyle'
import { LanguageProvider } from './LanguageProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <GlobalStyle />
      <App />
    </LanguageProvider>
  </StrictMode>,
)
