import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id)
      if (item) {
        item.quantity += 1
      } else {
        state.items.push({ 
          ...action.payload, 
          quantity: 1 
        })
      }
    },
    
    // Remove ONE quantity at a time
    removeFromCart: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id)
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1
        } else {
          state.items = state.items.filter(i => i.id !== action.payload.id)
        }
      }
    },
    
    // Remove ENTIRE product
    removeEntireProduct: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload.id)
    },
    
    // NEW: Clear entire cart
    clearCart: (state) => {
      state.items = []
    }
  }
})

export const { addToCart, removeFromCart, removeEntireProduct, clearCart } = cartSlice.actions
export default cartSlice.reducer