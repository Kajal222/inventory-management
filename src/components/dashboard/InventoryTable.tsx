"use client";

import React, { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectFilteredInventory } from "@/store/selectors/inventorySelectors";
import { InventoryItem } from "@/types/inventory";
import InventoryRow from "./InventoryRow";
import { ChevronUp, ChevronDown, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetInventoryQuery } from "@/store/slices/inventoryApi";
import { setItems } from "@/store/slices/inventorySlice";
import { useBulkSelection } from "@/hooks/useBulkSelection";
import { useInventoryFilters } from "@/hooks/useInventoryFilters";
import { useVirtualizedRows } from "@/hooks/useVirtualizedRows";

const InventoryTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data: apiData, isLoading, error } = useGetInventoryQuery();
  const items = useAppSelector(selectFilteredInventory);
  const { filters, handleSort } = useInventoryFilters();
  const { sortBy, sortOrder } = filters;
  const { selectedIds, isAllSelected, handleSelectAll } = useBulkSelection(items);

  const parentRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (apiData?.data) {
      dispatch(setItems(apiData.data));
    }
  }, [apiData, dispatch]);

  const rowVirtualizer = useVirtualizedRows({
    count: items.length,
    parentRef,
  });

  const SortIcon = useCallback(({ field }: { field: keyof InventoryItem }) => {
    if (sortBy !== field) return <ChevronsUpDown className="w-3.5 h-3.5 ml-1 text-gray-400" />;
    return sortOrder === "asc" ? (
      <ChevronUp className="w-3.5 h-3.5 ml-1 text-blue-600" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 ml-1 text-blue-600" />
    );
  }, [sortBy, sortOrder]);

  const columns = useMemo(() => [
    { label: "SKU", field: "sku" as const, width: "w-[10%]" },
    { label: "Product Name", field: "name" as const, width: "w-[15%]" },
    { label: "Category", field: "category" as const, width: "w-[10%]" },
    { label: "Warehouse", field: "warehouse" as const, width: "w-[10%]" },
    { label: "Stock", field: "stock" as const, width: "w-[8%]", align: "text-right pr-8" },
    { label: "Reorder", field: "reorderLevel" as const, width: "w-[8%]", align: "text-right pr-8" },
    { label: "Status", field: "status" as const, width: "w-[12%]" },
    { label: "Price", field: "price" as const, width: "w-[8%]", align: "text-right pr-8" },
    { label: "Updated", field: "lastUpdated" as const, width: "w-[10%]" },
  ], []);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center h-[600px]">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Fetching Inventory Data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-red-200 shadow-sm flex flex-col items-center justify-center h-[600px]">
        <p className="text-red-600 font-bold mb-2">Error loading inventory</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[700px]">
      {/* Table Body (Virtualized with Header) */}
      <div
        ref={parentRef}
        className="flex-1 overflow-auto bg-white scrollbar-thin scrollbar-thumb-gray-200"
        style={{ contain: "strict" }}
      >
        {/* Table Header - Sticky */}
        <div className="sticky top-0 z-20 flex items-center bg-gray-50 border-b border-gray-200 px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider min-w-[1200px]">
          <div className="w-[4%] flex items-center justify-center">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={handleSelectAll}
              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              aria-label="Select all filtered items"
            />
          </div>
          {columns.map((col) => (
            <div
              key={col.field}
              className={cn("flex items-center cursor-pointer hover:text-gray-700 transition-colors", col.width, col.align)}
              onClick={() => handleSort(col.field)}
            >
              {col.label}
              <SortIcon field={col.field} />
            </div>
          ))}
          <div className="w-[12%] text-right pr-4">Actions</div>
        </div>

        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            minWidth: "1200px",
            position: "relative",
          }}
        >
          {mounted && rowVirtualizer.getVirtualItems().map((virtualRow) => (
            <InventoryRow
              key={virtualRow.key}
              item={items[virtualRow.index]}
              isSelected={selectedIds.includes(items[virtualRow.index].id)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${virtualRow.size}px`,
                transform: `translateY(${virtualRow.start}px)`,
              }}
            />
          ))}
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 py-20">
              <p className="text-lg font-medium">No items match your filters</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Table Footer */}
      <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 text-[11px] font-medium text-gray-500 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span>
            Showing <span className="font-bold text-gray-900">{items.length}</span> of <span className="font-bold text-gray-900">{apiData?.total || 0}</span> items
          </span>
          {selectedIds.length > 0 && (
            <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
              {selectedIds.length} items selected
            </span>
          )}
        </div>
        <div>
          Data fetched via <span className="font-bold text-blue-600">RTK Query</span> • Virtualized Grid
        </div>
      </div>
    </div>
  );
};

export default InventoryTable;
