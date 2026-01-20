import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { InventoryItem } from "@/types/inventory";
import { initialInventory } from "@/lib/mockData";
import { calculateStatus } from "@/lib/utils";

interface InventoryState {
  items: InventoryItem[];
}

const initialState: InventoryState = {
  items: initialInventory,
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    updateStock: (state, action: PayloadAction<{ id: string; amount: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.stock = Math.max(0, item.stock + action.payload.amount);
        item.status = calculateStatus(item.stock, item.reorderLevel);
        item.lastUpdated = new Date().toISOString();
      }
    },
    markAsDamaged: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        const damageAmount = Math.floor(Math.random() * 5) + 1;
        item.stock = Math.max(0, item.stock - damageAmount);
        item.status = calculateStatus(item.stock, item.reorderLevel);
        item.lastUpdated = new Date().toISOString();
      }
    },
    restock: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        const restockAmount = Math.floor(Math.random() * 41) + 10;
        item.stock = item.reorderLevel + restockAmount;
        item.status = calculateStatus(item.stock, item.reorderLevel);
        item.lastUpdated = new Date().toISOString();
      }
    },
  },
});

export const { updateStock, markAsDamaged, restock } = inventorySlice.actions;
export default inventorySlice.reducer;
