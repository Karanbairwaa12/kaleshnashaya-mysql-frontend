import { configureStore } from "@reduxjs/toolkit";
// import chatReducer from "../features/chat/chatSlice"
import authReducer from "../features/auth/authSlice"
import templateReducer from "../features/template/templateSlice"

export const store = configureStore({
  reducer: {
    // chat: chatReducer,
    auth: authReducer,
    templates:templateReducer
  },
});

export default store;
