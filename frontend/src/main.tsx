import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './theme/globals.css'
import './components/Button.css'
import './components/Card.css'
import './components/Input.css'
import './components/Navbar.css'
import './components/ThemeSwitcher.css'
import './styles/AppLayout.css'
import './styles/LoginPage.css'
import './styles/DashboardPage.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
