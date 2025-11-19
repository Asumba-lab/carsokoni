import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  total: 0,
  itemCount: 0
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (!existing) state.items.push({ ...action.payload, quantity: 1 })
      state.itemCount = state.items.reduce((s, i) => s + i.quantity, 0)
      state.total = state.items.reduce((s, i) => s + i.price * i.quantity, 0)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
      state.itemCount = state.items.reduce((s, i) => s + i.quantity, 0)
      state.total = state.items.reduce((s, i) => s + i.price * i.quantity, 0)
    },
    updateCartQuantity(state, action) {
      const { id, quantity } = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) item.quantity = quantity
      state.itemCount = state.items.reduce((s, i) => s + i.quantity, 0)
      state.total = state.items.reduce((s, i) => s + i.price * i.quantity, 0)
    },
    clearCart(state) {
      state.items = []
      state.total = 0
      state.itemCount = 0
    }
  }
})

export const { addToCart, removeFromCart, updateCartQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
