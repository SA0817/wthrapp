import { configureStore } from "@reduxjs/toolkit";
import climateReducer from "../components/climate/climateSlice";

export const appStore = configureStore({
  reducer: {
    climate: climateReducer,
  },
});