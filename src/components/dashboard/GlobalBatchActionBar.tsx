"use client";

import React from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { deleteItems } from "@/store/slices/inventorySlice";
import { Trash2, Download, X } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { useBulkSelection } from "@/hooks/useBulkSelection";
import { selectFilteredInventory } from "@/store/selectors/inventorySelectors";

const GlobalBatchActionBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectFilteredInventory);
  const { selectedIds, handleClearSelection, handleDeleteSelected } = useBulkSelection(items);

  if (selectedIds.length === 0) return null;

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedIds.length} items?`)) {
      handleDeleteSelected();
    }
  };

  const handleExport = () => {
    const selectedItems = items.filter((item) => selectedIds.includes(item.id));
    const headers = ["ID", "SKU", "Name", "Category", "Warehouse", "Stock", "Price", "Status", "Last Updated"];
    const csvContent = [
      headers.join(","),
      ...selectedItems.map((item) =>
        [
          `"${item.id}"`,
          `"${item.sku}"`,
          `"${item.name.replace(/"/g, '""')}"`,
          `"${item.category}"`,
          `"${item.warehouse}"`,
          item.stock,
          item.price,
          `"${item.status}"`,
          `"${formatDateTime(item.lastUpdated)}"`,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `inventory_export_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-8 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300"
      role="region"
      aria-label="Global Batch Action Bar"
    >
      <div className="flex items-center gap-3 pr-8 border-r border-gray-700">
        <span className="flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full text-xs font-bold">
          {selectedIds.length}
        </span>
        <span className="text-sm font-medium">Items Selected</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 rounded-lg transition-colors text-sm font-semibold"
          aria-label="Export selected to CSV"
        >
          <Download className="w-4 h-4" />
          <span>Export to CSV</span>
        </button>

        <button
          onClick={handleDelete}
          className="flex items-center gap-2 px-4 py-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors text-sm font-semibold"
          aria-label="Delete selected items"
        >
          <Trash2 className="w-4 h-4" />
          <span>Delete Selected</span>
        </button>
      </div>

      <button
        onClick={handleClearSelection}
        className="ml-4 p-1 hover:bg-white/10 rounded-full transition-colors"
        aria-label="Clear selection"
      >
        <X className="w-5 h-5 text-gray-400" />
      </button>
    </div>
  );
};

export default GlobalBatchActionBar;
