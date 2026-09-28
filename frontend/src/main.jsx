import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/globals.css'

/**
 * HashRouter (URLs like #/about) instead of BrowserRouter on purpose:
 * it needs no server-side rewrite rules, so the built site works
 * whether it's opened as a static file, served by Vite, or hosted
 * on any plain static host (GitHub Pages, S3, etc.) without extra config.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
