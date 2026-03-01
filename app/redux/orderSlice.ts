import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
  image?: string  // ✅ Added for display
}

export interface Order {
  id: string
  totalAmount: number
  items: OrderItem[]
  createdAt: string
  status?: 'pending' | 'paid' | 'shipped' | 'delivered'  // ✅ Added
  shippingAddress?: any  // ✅ Added
  userEmail?: string     // ✅ For admin view
}

interface OrderState {
  orders: Order[]        // User's personal orders (existing)
  allOrders: Order[]     // ✅ NEW: Admin all orders
  loading: boolean       // ✅ NEW: Loading state
}

const initialState: OrderState = {
  orders: [],
  allOrders: [],
  loading: false
}

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    // ✅ YOUR EXISTING ACTIONS - Enhanced
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload)
      // Auto-save to localStorage
      localStorage.setItem('userOrders', JSON.stringify(state.orders))
    },
    
    clearOrders: (state) => {
      state.orders = []
      localStorage.removeItem('userOrders')
    },

    // ✅ NEW ACTIONS - Backward compatible
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload
    },

    // Admin: Load all orders
    setAllOrders: (state, action: PayloadAction<Order[]>) => {
      state.allOrders = action.payload
    },

    // Admin: Update order status
    updateOrderStatus: (state, action: PayloadAction<{id: string, status: Order['status']}>) => {
      const order = state.allOrders.find(o => o.id === action.payload.id)
      if (order) {
        order.status = action.payload.status
      }
      // Update user orders too
      const userOrder = state.orders.find(o => o.id === action.payload.id)
      if (userOrder) {
        userOrder.status = action.payload.status
      }
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    }
  }
})

export const { 
  addOrder, 
  clearOrders, 
  setOrders,
  setAllOrders,
  updateOrderStatus,
  setLoading 
} = orderSlice.actions

export default orderSlice.reducer
