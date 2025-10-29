import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import cartReducer from "./slice/CartSlice.js"
import { Provider } from "react-redux"
import { configureStore } from '@reduxjs/toolkit'

const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
