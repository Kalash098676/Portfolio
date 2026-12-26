import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/oxanium/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/explore.css'
import './styles/sections.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
