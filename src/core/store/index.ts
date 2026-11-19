import { configureStore } from "@reduxjs/toolkit";
import librarySlice from "./library-slice";

export const store = configureStore({
  reducer: {
    library: librarySlice
  }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
