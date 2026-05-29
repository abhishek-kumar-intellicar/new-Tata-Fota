import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeStore";
import userReducer from "./userStore";
import authReducer from "./authStore";
export { default as themeReducer } from "./themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
