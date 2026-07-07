import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CounterContProvider } from './countercontext/countcont.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterContProvider>
      <App />
    </CounterContProvider>
  </StrictMode>,
)
