import { configureStore } from "@reduxjs/toolkit";
import inventoryReducer from "./slices/inventorySlice";
import filtersReducer from "./slices/filtersSlice";
import selectionReducer from "./slices/selectionSlice";
import { inventoryApi } from "./slices/inventoryApi";

export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
    filters: filtersReducer,
    selection: selectionReducer,
    [inventoryApi.reducerPath]: inventoryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(inventoryApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
