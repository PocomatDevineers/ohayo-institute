import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import QueryProvider from './providers/QueryProvider'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    
      <QueryProvider>
        <App />
      </QueryProvider>
  
  </React.StrictMode>
)
