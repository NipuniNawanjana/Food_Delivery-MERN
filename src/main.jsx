import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import StoreContextProvider from './components/context/StoreContext.jsx'

const container = document.getElementById('root')
const root = createRoot(container)

root.render(
  <React.StrictMode>
    <BrowserRouter>
    <StoreContextProvider>
  <App />
    </StoreContextProvider>

    
    </BrowserRouter>
  </React.StrictMode>
)
