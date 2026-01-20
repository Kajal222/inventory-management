import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { InventoryItem } from "@/types/inventory";
import { subDays, isAfter } from "date-fns";

const selectInventoryItems = (state: RootState) => state.inventory.items;
const selectFilters = (state: RootState) => state.filters;

export const selectFilteredInventory = createSelector(
  [selectInventoryItems, selectFilters],
  (items, filters) => {
    return items
      .filter((item) => {
        // Stage 1: Primary Filters
        const categoryMatch = filters.categories.length === 0 || filters.categories.includes(item.category);
        const warehouseMatch = filters.warehouses.length === 0 || filters.warehouses.includes(item.warehouse);
        const statusMatch = filters.statuses.length === 0 || filters.statuses.includes(item.status);

        // Stage 2: Advanced Filters
        const stockMatch = item.stock >= filters.stockRange[0] && item.stock <= filters.stockRange[1];
        const priceMatch = item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1];
        
        let dateMatch = true;
        if (filters.lastUpdatedWithinDays) {
          const thresholdDate = subDays(new Date(), filters.lastUpdatedWithinDays);
          dateMatch = isAfter(new Date(item.lastUpdated), thresholdDate);
        }

        // Stage 3: Search
        const searchLower = filters.searchQuery.toLowerCase();
        const searchMatch = 
          item.name.toLowerCase().includes(searchLower) || 
          item.sku.toLowerCase().includes(searchLower);

        return categoryMatch && warehouseMatch && statusMatch && stockMatch && priceMatch && dateMatch && searchMatch;
      })
      .sort((a, b) => {
        const { sortBy, sortOrder } = filters;
        const valA = a[sortBy];
        const valB = b[sortBy];

        if (typeof valA === "string" && typeof valB === "string") {
          return sortOrder === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }

        if (typeof valA === "number" && typeof valB === "number") {
          return sortOrder === "asc" ? valA - valB : valB - valA;
        }

        return 0;
      });
  }
);

export const selectInventoryStats = createSelector(
  [selectInventoryItems],
  (items) => {
    return {
      total: items.length,
      inStock: items.filter((i) => i.status === "In Stock").length,
      lowStock: items.filter((i) => i.status === "Low Stock").length,
      outOfStock: items.filter((i) => i.status === "Out of Stock").length,
    };
  }
);
