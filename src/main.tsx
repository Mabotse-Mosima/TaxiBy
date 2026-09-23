import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Page from '../apps/Splash/page'
import '../apps/Splash/globals.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
