import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Cartcontextprovider } from './context/context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cartcontextprovider>
      <App />
    </Cartcontextprovider>

  </StrictMode>,
)
