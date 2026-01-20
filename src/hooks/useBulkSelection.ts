import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSelect, selectMany, deselectMany, clearSelection, deleteSelected } from "@/store/slices/selectionSlice";
import { useCallback, useMemo } from "react";
import { InventoryItem } from "@/types/inventory";

export function useBulkSelection(items: InventoryItem[]) {
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.selection.selectedIds);

  const isAllSelected = useMemo(() => 
    items.length > 0 && items.every(item => selectedIds.includes(item.id)),
  [items, selectedIds]);

  const handleSelectAll = useCallback(() => {
    const itemIds = items.map(item => item.id);
    if (isAllSelected) {
      dispatch(deselectMany(itemIds));
    } else {
      dispatch(selectMany(itemIds));
    }
  }, [dispatch, items, isAllSelected]);

  const handleToggleSelect = useCallback((id: string) => {
    dispatch(toggleSelect(id));
  }, [dispatch]);

  const handleClearSelection = useCallback(() => {
    dispatch(clearSelection());
  }, [dispatch]);

  const handleDeleteSelected = useCallback(() => {
    dispatch(deleteSelected(selectedIds));
  }, [dispatch, selectedIds]);

  return {
    selectedIds,
    isAllSelected,
    handleSelectAll,
    handleToggleSelect,
    handleClearSelection,
    handleDeleteSelected,
  };
}
