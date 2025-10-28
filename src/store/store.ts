import { configureStore } from '@reduxjs/toolkit';
import issuesReducer from './slices/issuesSlice';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
export const store = configureStore({
  reducer: {
    issues: issuesReducer,
    auth: authReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;