import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './build/new-scripts.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
