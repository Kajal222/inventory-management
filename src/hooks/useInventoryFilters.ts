import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCategories,
  setWarehouses,
  setStatuses,
  setStockRange,
  setPriceRange,
  setLastUpdatedFilter,
  setSearchQuery,
  resetFilters,
  setSorting,
} from "@/store/slices/filtersSlice";
import { Category, Warehouse, Status, InventoryItem } from "@/types/inventory";
import { useCallback } from "react";

export function useInventoryFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);

  const updateSearchQuery = useCallback((query: string) => {
    dispatch(setSearchQuery(query));
  }, [dispatch]);

  const toggleCategory = useCallback((cat: Category) => {
    const newCats = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    dispatch(setCategories(newCats));
  }, [dispatch, filters.categories]);

  const toggleStatus = useCallback((st: Status) => {
    const newSts = filters.statuses.includes(st)
      ? filters.statuses.filter((s) => s !== st)
      : [...filters.statuses, st];
    dispatch(setStatuses(newSts));
  }, [dispatch, filters.statuses]);

  const handlePriceChange = useCallback((price: number) => {
    dispatch(setPriceRange([filters.priceRange[0], price]));
  }, [dispatch, filters.priceRange]);

  const clearCategories = useCallback(() => {
    dispatch(setCategories([]));
  }, [dispatch]);

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  const handleSort = useCallback((field: keyof InventoryItem) => {
    const order = filters.sortBy === field && filters.sortOrder === "asc" ? "desc" : "asc";
    dispatch(setSorting({ field, order }));
  }, [dispatch, filters.sortBy, filters.sortOrder]);

  return {
    filters,
    updateSearchQuery,
    toggleCategory,
    toggleStatus,
    handlePriceChange,
    clearCategories,
    handleResetFilters,
    handleSort,
  };
}
