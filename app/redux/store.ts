import { configureStore, isServer } from '@reduxjs/toolkit';
import { combineReducers } from '@reduxjs/toolkit';
import { 
  persistReducer, 
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER 
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import cartReducer from './cartslice';
import orderReducer from './orderSlice';
import shippingReducer from './shippingSlice';

const rootReducer = combineReducers({
  cart: cartReducer,
  order: orderReducer,
  shipping: shippingReducer,
});

const persistConfig = {
  key: 'dialo-ecommerce',
  storage,
  whitelist: ['cart', 'shipping', 'order']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// ✅ Dynamic persistor (client-only)
let persistor;
if (typeof window !== 'undefined') {
  const { persistStore } = require('redux-persist');
  persistor = persistStore(store);
}

export { persistor };
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
