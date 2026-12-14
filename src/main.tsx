import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react'
import { HashRouter } from 'react-router-dom'
import { AppProvider } from './state'
import App from './App'
import './styles.css'
ReactDOM.createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><AppProvider><App /></AppProvider></HashRouter></StrictMode>)
