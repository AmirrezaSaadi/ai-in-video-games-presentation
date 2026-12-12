import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/fonts.css'
import './styles/global.css'
import './styles/presentation.css'

const container = document.getElementById('root')
if (!container) throw new Error('Root container #root was not found in index.html')

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
