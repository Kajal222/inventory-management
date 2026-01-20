"use client";

import React, { useCallback, useState } from "react";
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
} from "@/store/slices/filtersSlice";
import { Category, Warehouse, Status } from "@/types/inventory";
import { Search, RotateCcw, Filter, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = ["Electronics", "Fashion", "Home", "Books", "Beauty", "Sports"];
const WAREHOUSES: Warehouse[] = ["India", "USA", "Germany", "Singapore"];
const STATUSES: Status[] = ["In Stock", "Low Stock", "Out of Stock"];

const FiltersPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const toggleCategory = (cat: Category) => {
    const newCats = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    dispatch(setCategories(newCats));
  };

  const toggleWarehouse = (wh: Warehouse) => {
    const newWhs = filters.warehouses.includes(wh)
      ? filters.warehouses.filter((w) => w !== wh)
      : [...filters.warehouses, wh];
    dispatch(setWarehouses(newWhs));
  };

  const toggleStatus = (st: Status) => {
    const newSts = filters.statuses.includes(st)
      ? filters.statuses.filter((s) => s !== st)
      : [...filters.statuses, st];
    dispatch(setStatuses(newSts));
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name or SKU"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={filters.searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
            {isAdvancedOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <button
            onClick={() => dispatch(resetFilters())}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Categories</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-colors border",
                  filters.categories.includes(cat)
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-300 text-gray-600 hover:border-blue-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Warehouse Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Warehouses</label>
          <div className="flex flex-wrap gap-2">
            {WAREHOUSES.map((wh) => (
              <button
                key={wh}
                onClick={() => toggleWarehouse(wh)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-colors border",
                  filters.warehouses.includes(wh)
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-white border-gray-300 text-gray-600 hover:border-indigo-500"
                )}
              >
                {wh}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
          <div className="flex flex-wrap gap-2">
            {STATUSES.map((st) => (
              <button
                key={st}
                onClick={() => toggleStatus(st)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-colors border",
                  filters.statuses.includes(st)
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "bg-white border-gray-300 text-gray-600 hover:border-emerald-500"
                )}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isAdvancedOpen && (
        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Stock Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Stock Range (0 - 500)</label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="0"
                max="500"
                value={filters.stockRange[0]}
                onChange={(e) => dispatch(setStockRange([parseInt(e.target.value) || 0, filters.stockRange[1]]))}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
              <span className="text-gray-400">to</span>
              <input
                type="number"
                min="0"
                max="500"
                value={filters.stockRange[1]}
                onChange={(e) => dispatch(setStockRange([filters.stockRange[0], parseInt(e.target.value) || 500]))}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Price Range ($)</label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="0"
                max="2000"
                value={filters.priceRange[0]}
                onChange={(e) => dispatch(setPriceRange([parseInt(e.target.value) || 0, filters.priceRange[1]]))}
                className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
              />
              <span className="text-gray-400">to</span>
              <input
                type="number"
                min="0"
                max="2000"
                value={filters.priceRange[1]}
                onChange={(e) => dispatch(setPriceRange([filters.priceRange[0], parseInt(e.target.value) || 2000]))}
                className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>

          {/* Date Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Updated Within</label>
            <div className="flex gap-2">
              {[7, 30, 90].map((days) => (
                <button
                  key={days}
                  onClick={() => dispatch(setLastUpdatedFilter(filters.lastUpdatedWithinDays === days ? null : (days as 7 | 30 | 90)))}
                  className={cn(
                    "px-3 py-1 rounded border text-xs font-medium transition-colors",
                    filters.lastUpdatedWithinDays === days
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "bg-white border-gray-300 text-gray-600 hover:border-purple-500"
                  )}
                >
                  {days}d
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FiltersPanel;
