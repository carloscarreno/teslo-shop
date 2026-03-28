import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { TesloShowApp } from './TesloShowApp'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TesloShowApp />
  </StrictMode>,
)
