import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './Reducer Counter/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
