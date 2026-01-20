"use client";

import React, { memo, useCallback } from "react";
import { InventoryItem } from "@/types/inventory";
import { useAppDispatch } from "@/store/hooks";
import { updateStock, markAsDamaged, restock } from "@/store/slices/inventorySlice";
import { toggleSelect } from "@/store/slices/selectionSlice";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { ArrowUp, ArrowDown, ShieldAlert, RefreshCw } from "lucide-react";

interface InventoryRowProps {
  item: InventoryItem;
  isSelected: boolean;
  style?: React.CSSProperties;
}

const InventoryRow: React.FC<InventoryRowProps> = ({ item, isSelected, style }) => {
  const dispatch = useAppDispatch();

  const handleToggleSelect = useCallback(() => {
    dispatch(toggleSelect(item.id));
  }, [dispatch, item.id]);

  const handleIncrease = useCallback(() => {
    dispatch(updateStock({ id: item.id, amount: 10 }));
  }, [dispatch, item.id]);

  const handleDecrease = useCallback(() => {
    dispatch(updateStock({ id: item.id, amount: -10 }));
  }, [dispatch, item.id]);

  const handleDamage = useCallback(() => {
    dispatch(markAsDamaged(item.id));
  }, [dispatch, item.id]);

  const handleRestock = useCallback(() => {
    dispatch(restock(item.id));
  }, [dispatch, item.id]);

  const statusColors = {
    "In Stock": "bg-green-50 text-green-700 border-green-200",
    "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
    "Out of Stock": "bg-red-50 text-red-700 border-red-200",
  };

  if (!item) return null;

  return (
    <div
      style={style}
      className={cn(
        "flex items-center border-b border-gray-100 transition-colors px-4 py-2 text-sm text-gray-700 min-w-[1200px] group",
        isSelected ? "bg-blue-50/50" : "hover:bg-gray-50/80"
      )}
      role="row"
      aria-selected={isSelected}
      aria-label={item.accessibility_label || `Product: ${item.name}`}
    >
      <div className="w-[4%] flex items-center justify-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleToggleSelect}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggleSelect();
            }
          }}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          aria-label={`Select ${item.name}`}
        />
      </div>
      <div className="w-[10%] font-medium text-gray-900">{item.sku}</div>
      <div className="w-[15%] truncate pr-4 font-semibold">{item.name}</div>
      <div className="w-[10%]">
        <span className="px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-wider">
          {item.category}
        </span>
      </div>
      <div className="w-[10%]">{item.warehouse}</div>
      <div className="w-[8%] font-mono text-right pr-8">{item.stock}</div>
      <div className="w-[8%] font-mono text-right pr-8 text-gray-400">{item.reorderLevel}</div>
      <div className="w-[12%]">
        <span className={cn("px-2.5 py-0.5 rounded-full text-[11px] font-bold border", statusColors[item.status])}>
          {item.status}
        </span>
      </div>
      <div className="w-[8%] font-bold text-right pr-8">{formatCurrency(item.price)}</div>
      <div className="w-[10%] text-gray-400 text-[11px]">{formatDate(item.lastUpdated)}</div>
      <div className="w-[12%] flex items-center gap-1 justify-end pr-4">
        <button
          onClick={handleIncrease}
          title="Increase Stock (+10)"
          className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
          aria-label="Increase stock"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleDecrease}
          title="Decrease Stock (-10)"
          disabled={item.stock === 0}
          className="p-1.5 hover:bg-amber-100 text-amber-600 rounded-lg transition-colors disabled:opacity-30"
          aria-label="Decrease stock"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleDamage}
          title="Mark as Damaged"
          className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
          aria-label="Mark as damaged"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleRestock}
          title="Restock"
          className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg transition-colors"
          aria-label="Restock item"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default memo(InventoryRow);
