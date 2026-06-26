import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { LedgerProvider } from './context/LedgerContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LedgerProvider>
      <App />
    </LedgerProvider>
  </React.StrictMode>,
)