import React from 'react'
import Cart from './components/Cart'
import Products from './components/Products'

function App() {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '1200px', 
      margin: '0 auto',
      padding: '20px'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#6a1b9a',
        marginBottom: '30px'
      }}>
        🛍️ Redux Toolkit Cart
      </h1>
      <Products />
      <Cart />
    </div>
  )
}

export default App