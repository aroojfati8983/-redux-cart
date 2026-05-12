import React from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../features/cartSlice'

function Products() {
  const dispatch = useDispatch()
  const products = [
        { id: 1, name: 'Office Chair', price: 8500, image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=200&h=150&fit=crop' },
    { id: 2, name: 'Wooden Chair', price: 4500, image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=200&h=150&fit=crop' },
    { id: 3, name: 'Arm Chair', price: 12000, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=200&h=150&fit=crop' },
    { id: 4, name: 'Dining Chair', price: 3500, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=200&h=150&fit=crop' },
  ]
  return (
    <div 
      style={{
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '20px', 
        justifyContent: 'center', 
        padding: '20px'
      }}
    >
      {products.map(product => (
        <div 
          key={product.id} 
          style={{
            border: '1px solid #3378', 
            borderRadius: '8px', 
            padding: '20px', 
            width: '200px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            backgroundColor: 'white'
          }}
        >
          <img 
            src={product.image} 
            alt={product.name}
            style={{
              width: '100%',
              height: '150px',
              objectFit: 'cover',
              borderRadius: '8px',
              marginBottom: '10px'
            }}
          />
          <h3>{product.name}</h3>
          <p style={{fontSize: '18px', color: '#666'}}>Price: ${product.price}</p>
          <button 
            onClick={() => dispatch(addToCart(product))}  
            style={{
              background: '#6a1b9a',
              border: 'none',
              borderRadius: '5px',
              color: 'white',
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#8e24aa'}
            onMouseLeave={(e) => e.target.style.background = '#6a1b9a'}
          >
            Add to Cart 🛒
          </button>
        </div>
      ))}
    </div>
  )
}

export default Products