import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SelectionState {
  selectedIds: string[];
}

const initialState: SelectionState = {
  selectedIds: [],
};

const selectionSlice = createSlice({
  name: "selection",
  initialState,
  reducers: {
    toggleSelect: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter((selectedId) => selectedId !== id);
      } else {
        state.selectedIds.push(id);
      }
    },
    selectMany: (state, action: PayloadAction<string[]>) => {
      const ids = action.payload;
      // Add only unique IDs
      const currentSet = new Set(state.selectedIds);
      ids.forEach(id => currentSet.add(id));
      state.selectedIds = Array.from(currentSet);
    },
    deselectMany: (state, action: PayloadAction<string[]>) => {
      const ids = action.payload;
      const idsToRemove = new Set(ids);
      state.selectedIds = state.selectedIds.filter(id => !idsToRemove.has(id));
    },
    clearSelection: (state) => {
      state.selectedIds = [];
    },
    deleteSelected: (state, _action: PayloadAction<string[] | undefined>) => {
      // Note: The actual deletion from inventory is handled by inventorySlice 
      // listening to this action. We just clear the selection here.
      state.selectedIds = [];
    },
  },
});

export const { toggleSelect, selectMany, deselectMany, clearSelection, deleteSelected } = selectionSlice.actions;
export default selectionSlice.reducer;
