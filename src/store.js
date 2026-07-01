import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./compo/service/todoSlice";

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
})