import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FiltersState, Category, Warehouse, Status, InventoryItem } from "@/types/inventory";

const initialState: FiltersState = {
  categories: [],
  warehouses: [],
  statuses: [],
  stockRange: [0, 500],
  priceRange: [0, 2000],
  lastUpdatedWithinDays: null,
  searchQuery: "",
  sortBy: "lastUpdated",
  sortOrder: "desc",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    setWarehouses: (state, action: PayloadAction<Warehouse[]>) => {
      state.warehouses = action.payload;
    },
    setStatuses: (state, action: PayloadAction<Status[]>) => {
      state.statuses = action.payload;
    },
    setStockRange: (state, action: PayloadAction<[number, number]>) => {
      state.stockRange = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
    },
    setLastUpdatedFilter: (state, action: PayloadAction<FiltersState["lastUpdatedWithinDays"]>) => {
      state.lastUpdatedWithinDays = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSorting: (state, action: PayloadAction<{ field: keyof InventoryItem; order: "asc" | "desc" }>) => {
      state.sortBy = action.payload.field;
      state.sortOrder = action.payload.order;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setCategories,
  setWarehouses,
  setStatuses,
  setStockRange,
  setPriceRange,
  setLastUpdatedFilter,
  setSearchQuery,
  setSorting,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
