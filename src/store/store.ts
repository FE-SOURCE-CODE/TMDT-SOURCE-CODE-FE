import { configureStore } from '@reduxjs/toolkit';
import walletReducer from './slices/walletSlice';
import detailReducer from './slices/detailSlice';
import sellerReducer from './slices/sellerSlice';
import adminReducer from './slices/adminSlice';
import shopReducers from './shopReducers';

export const store = configureStore({
  reducer: {
    ...shopReducers,
    wallet: walletReducer,
    detail: detailReducer,
    seller: sellerReducer,
    admin: adminReducer,
  },
  devTools: true,
});

if (typeof window !== 'undefined') {
  (window as any).store = store;
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
