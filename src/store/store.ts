import { configureStore } from '@reduxjs/toolkit';
import { hadithApi } from '../services/api';

export const store = configureStore({
  reducer: {
    [hadithApi.reducerPath]: hadithApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(hadithApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
