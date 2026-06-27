import { configureStore } from "@reduxjs/toolkit";
import { GeneralApi } from "../services/generalService";

export const store = configureStore({
  reducer: {
    [GeneralApi.reducerPath]: GeneralApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(GeneralApi.middleware),
});