import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@store/slices/authSlice';
import dataReducer from '@store/slices/dataSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    data: dataReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
