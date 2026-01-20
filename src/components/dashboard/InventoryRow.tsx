"use client";

import React, { memo } from "react";
import { InventoryItem } from "@/types/inventory";
import { useAppDispatch } from "@/store/hooks";
import { updateStock, markAsDamaged, restock } from "@/store/slices/inventorySlice";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { ArrowUp, ArrowDown, ShieldAlert, RefreshCw } from "lucide-react";

interface InventoryRowProps {
  item: InventoryItem;
  style?: React.CSSProperties;
}

const InventoryRow: React.FC<InventoryRowProps> = ({ item, style }) => {
  const dispatch = useAppDispatch();

  const statusColors = {
    "In Stock": "bg-green-100 text-green-700 border-green-200",
    "Low Stock": "bg-amber-100 text-amber-700 border-amber-200",
    "Out of Stock": "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div
      style={style}
      className="flex items-center border-b border-gray-100 hover:bg-gray-50 transition-colors px-4 py-2 text-sm text-gray-700 min-w-[1200px]"
    >
      <div className="w-[10%] font-medium text-gray-900">{item.sku}</div>
      <div className="w-[15%] truncate pr-4 font-semibold">{item.name}</div>
      <div className="w-[10%]">
        <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider">
          {item.category}
        </span>
      </div>
      <div className="w-[10%]">{item.warehouse}</div>
      <div className="w-[8%] font-mono text-right pr-8">{item.stock}</div>
      <div className="w-[8%] font-mono text-right pr-8 text-gray-400">{item.reorderLevel}</div>
      <div className="w-[12%]">
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border", statusColors[item.status])}>
          {item.status}
        </span>
      </div>
      <div className="w-[8%] font-semibold text-right pr-8">{formatCurrency(item.price)}</div>
      <div className="w-[12%] truncate pr-4 text-gray-500">{item.supplier}</div>
      <div className="w-[10%] text-gray-400 text-xs">{formatDate(item.lastUpdated)}</div>
      <div className="w-[12%] flex items-center gap-1.5 justify-end">
        <button
          onClick={() => dispatch(updateStock({ id: item.id, amount: 10 }))}
          title="Increase Stock (+10)"
          className="p-1.5 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-100"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => dispatch(updateStock({ id: item.id, amount: -10 }))}
          title="Decrease Stock (-10)"
          disabled={item.stock === 0}
          className="p-1.5 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors border border-transparent hover:border-amber-100 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => dispatch(markAsDamaged(item.id))}
          title="Mark as Damaged"
          className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors border border-transparent hover:border-red-100"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => dispatch(restock(item.id))}
          title="Restock"
          className="p-1.5 hover:bg-green-50 text-green-600 rounded-lg transition-colors border border-transparent hover:border-green-100"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default memo(InventoryRow);
