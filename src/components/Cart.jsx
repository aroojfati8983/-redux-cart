import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, addToCart, removeEntireProduct, clearCart } from '../features/cartSlice'

function Cart() {
  const cartItems = useSelector(state => state.cart.items)
  const dispatch = useDispatch()
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

  // Handle Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty! Add some items first.')
      return
    }
    setShowCheckoutModal(true)
  }

  // Confirm Order
  const confirmOrder = () => {
    // Create order object
    const order = {
      id: Date.now(),
      items: [...cartItems],
      totalAmount: totalPrice,
      totalItems: totalItems,
      date: new Date().toLocaleString(),
      status: 'Pending'
    }

    // Get existing orders from localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    existingOrders.push(order)
    localStorage.setItem('orders', JSON.stringify(existingOrders))

    // Clear cart
    dispatch(clearCart())
    setShowCheckoutModal(false)
    setOrderPlaced(true)

    // Show success message
    setTimeout(() => {
      setOrderPlaced(false)
    }, 3000)
  }

  return (
    <div 
      style={{
        maxWidth: '600px',
        margin: 'auto',
        padding: '20px'
      }}
    >
      {/* Order Placed Success Message */}
      {orderPlaced && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          textAlign: 'center',
          border: '1px solid #c3e6cb',
          animation: 'slideDown 0.5s ease'
        }}>
          ✅ Order placed successfully! Check console for order details.
        </div>
      )}

      <h2>Your Cart ({totalItems} items)</h2>

      {cartItems.length === 0 ? (
        <p 
          style={{
            textAlign: 'center',
            padding: '40px',
            background: '#f5f5f5',
            borderRadius: '8px'
          }}
        >
          Your cart is empty
        </p>
      ) : (
        <>
          <div>
            {cartItems.map(item => (
              <div 
                key={item.id}  
                style={{
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  borderBottom: '2px solid #ccc', 
                  padding: '10px', 
                  marginBottom: '10px',
                  gap: '15px',
                  flexWrap: 'wrap'
                }}
              >
                <img 
                  src={item.image || `https://picsum.photos/id/${item.id}/50/50`} 
                  alt={item.name}
                  style={{
                    width: '50px',
                    height: '50px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />
                
                <div style={{flex: 1}}>
                  <h3 style={{margin: 0}}>{item.name}</h3>
                  <p style={{margin: '5px 0', color: '#666'}}>${item.price} each</p>
                </div>
                
                {/* Quantity Controls */}
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <button 
                    onClick={() => dispatch(removeFromCart({id: item.id}))}
                    style={{
                      backgroundColor: '#ff5252',
                      borderRadius: '5px',
                      color: 'white',
                      border: 'none',
                      width: '35px',
                      height: '35px',
                      cursor: 'pointer',
                      fontSize: '20px',
                      fontWeight: 'bold'
                    }}
                  >
                    -
                  </button>
                  
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    minWidth: '30px',
                    textAlign: 'center'
                  }}>
                    {item.quantity}
                  </span>
                  
                  <button 
                    onClick={() => dispatch(addToCart(item))}
                    style={{
                      backgroundColor: '#4caf50',
                      borderRadius: '5px',
                      color: 'white',
                      border: 'none',
                      width: '35px',
                      height: '35px',
                      cursor: 'pointer',
                      fontSize: '20px',
                      fontWeight: 'bold'
                    }}
                  >
                    +
                  </button>
                </div>
                
                <p style={{margin: 0, fontWeight: 'bold', minWidth: '80px'}}>
                  ${item.price * item.quantity}
                </p>
                
                <button 
                  onClick={() => dispatch(removeEntireProduct({id: item.id}))}
                  style={{
                    backgroundColor: '#dc3545',
                    borderRadius: '5px',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          {/* Cart Summary */}
          <div style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'right',
            border: '1px solid #dee2e6'
          }}>
            <h3>Total Items: {totalItems}</h3>
            <h3>Total Price: ${totalPrice}</h3>
            
            {/* Checkout Button */}
            <button 
              onClick={handleCheckout}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                marginTop: '10px',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#218838'
                e.target.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#28a745'
                e.target.style.transform = 'scale(1)'
              }}
            >
              Proceed to Checkout 💳
            </button>
          </div>
        </>
      )}

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 5px 20px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{ marginTop: 0, color: '#333' }}>Order Summary</h2>
            
            <div style={{ marginBottom: '20px' }}>
              {cartItems.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div style={{
              borderTop: '2px solid #333',
              paddingTop: '10px',
              marginTop: '10px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 'bold',
                fontSize: '18px'
              }}>
                <span>Total:</span>
                <span>${totalPrice}</span>
              </div>
            </div>
            
            <div style={{ marginTop: '20px' }}>
              <h4>Payment Method</h4>
              <select style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: '1px solid #ccc',
                marginBottom: '15px'
              }}>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>PayPal</option>
                <option>Cash on Delivery</option>
              </select>
              
              <h4>Delivery Address</h4>
              <textarea 
                placeholder="Enter your delivery address..."
                rows="3"
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  marginBottom: '20px',
                  resize: 'vertical'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowCheckoutModal(false)}
                style={{
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button 
                onClick={confirmOrder}
                style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  )
}

export default Cart