import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Pickashu from './Pickashu'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Pickashu/>
  </StrictMode>,
)
