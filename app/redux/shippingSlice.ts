// redux/shippingSlice.ts (UPDATED)
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  shippingMethod: string
}

interface ShippingState {
  address: ShippingAddress | null
}

const initialState: ShippingState = {
  address: null
}

const shippingSlice = createSlice({
  name: 'shipping',
  initialState,
  reducers: {
    setShippingAddress: (state, action: PayloadAction<ShippingAddress>) => {
      state.address = action.payload
    },
    clearShippingAddress: (state) => {
      state.address = null
      localStorage.removeItem('shippingAddress')
    }
  }
})

export const { setShippingAddress, clearShippingAddress } = shippingSlice.actions
export default shippingSlice.reducer