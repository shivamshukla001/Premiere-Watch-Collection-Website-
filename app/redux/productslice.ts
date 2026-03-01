import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProductState {
  favorites: number[];
  filters: {
    category?: string;
    brand?: string;
    priceRange: [number, number];
  };
}

const initialState: ProductState = {
  favorites: [],
  filters: {
    category: undefined,
    brand: undefined,
    priceRange: [0, 10000]
  }
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const index = state.favorites.indexOf(action.payload);
      if (index > -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
    },
    setFilter: (state, action: PayloadAction<Partial<ProductState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    }
  }
});

export const { toggleFavorite, setFilter } = productSlice.actions;
export default productSlice.reducer;
