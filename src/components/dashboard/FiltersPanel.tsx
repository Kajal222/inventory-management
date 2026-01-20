"use client";

import React, { useCallback, useState, useEffect } from "react";
import { useInventoryFilters } from "@/hooks/useInventoryFilters";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { Category, Warehouse, Status } from "@/types/inventory";
import { Search, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = ["Electronics", "Fashion", "Home", "Books", "Beauty", "Sports"];
const STATUSES: Status[] = ["In Stock", "Low Stock", "Out of Stock"];

const FiltersPanel: React.FC = () => {
  const { 
    filters, 
    updateSearchQuery, 
    toggleCategory, 
    toggleStatus, 
    handlePriceChange, 
    clearCategories, 
    handleResetFilters 
  } = useInventoryFilters();

  const [localSearch, setLocalSearch] = useState(filters.searchQuery);
  const debouncedSearch = useDebouncedValue(localSearch, 300);

  useEffect(() => {
    updateSearchQuery(debouncedSearch);
  }, [debouncedSearch, updateSearchQuery]);

  useEffect(() => {
    setLocalSearch(filters.searchQuery);
  }, [filters.searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(e.target.value);
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-8" aria-label="Sidebar filters">
      <div className="space-y-2">
        <label htmlFor="search-input" className="block text-sm font-bold text-gray-900">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            id="search-input"
            type="text"
            placeholder="Name or SKU..."
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all"
            value={localSearch}
            onChange={handleSearchChange}
            aria-label="Search inventory"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-bold text-gray-900">Categories</label>
          {filters.categories.length > 0 && (
            <button 
              onClick={clearCategories}
              className="text-[10px] font-semibold text-blue-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-col gap-1.5" role="group" aria-label="Category filter">
          {CATEGORIES.map((cat) => (
            <label 
              key={cat} 
              className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors group"
            >
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className={cn(
                "text-sm transition-colors",
                filters.categories.includes(cat) ? "text-blue-700 font-medium" : "text-gray-600 group-hover:text-gray-900"
              )}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-bold text-gray-900">Price Range</label>
        <div className="space-y-4 px-1" aria-label="Price range filter">
          <input
            type="range"
            min="0"
            max="2000"
            step="10"
            value={filters.priceRange[1]}
            onChange={(e) => handlePriceChange(parseInt(e.target.value))}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>$0</span>
            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100 font-bold">
              Up to ${filters.priceRange[1]}
            </span>
            <span>$2000</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-bold text-gray-900">Availability</label>
        <div className="flex flex-col gap-1.5" role="group" aria-label="Availability filter">
          {STATUSES.map((st) => (
            <label 
              key={st} 
              className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors group"
            >
              <input
                type="checkbox"
                checked={filters.statuses.includes(st)}
                onChange={() => toggleStatus(st)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className={cn(
                "text-sm transition-colors",
                filters.statuses.includes(st) ? "text-blue-700 font-medium" : "text-gray-600 group-hover:text-gray-900"
              )}>
                {st}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={handleResetFilters}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
};

export default FiltersPanel;
