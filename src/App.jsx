import React from 'react'
import './App.css'
import { Outlet } from 'react-router'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import { ThemeProvider } from './Context/ThemeContext'
import { CartProvider } from './Context/CartContext'

function App() {

  return (
    <ThemeProvider>
      <CartProvider>
        <Navbar/>
      <main className='min-h-screen'>
        <Outlet/>
      </main>
      <Footer/>
      </CartProvider>
      
    </ThemeProvider>
  )
}

export default App
