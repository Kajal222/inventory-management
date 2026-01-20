import inventoryReducer, {
  deleteItems,
  setItems,
} from "../inventorySlice";
import { InventoryItem } from "@/types/inventory";

const mockItem: InventoryItem = {
  id: "1",
  sku: "SKU1",
  name: "Item 1",
  category: "Electronics",
  warehouse: "India",
  stock: 10,
  reorderLevel: 5,
  status: "In Stock",
  price: 100,
  supplier: "Supplier 1",
  lastUpdated: new Date().toISOString(),
};

describe("inventorySlice", () => {
  it("should handle deleteItems", () => {
    const initialState = {
      items: [mockItem, { ...mockItem, id: "2" }],
    };
    const actual = inventoryReducer(initialState, deleteItems(["1"]));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0].id).toBe("2");
  });

  it("should handle selection/deleteSelected", () => {
    const initialState = {
      items: [mockItem, { ...mockItem, id: "2" }],
    };
    const action = { type: "selection/deleteSelected", payload: ["1"] };
    const actual = inventoryReducer(initialState, action);
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0].id).toBe("2");
  });

  it("should handle setItems", () => {
    const initialState = { items: [] };
    const actual = inventoryReducer(initialState, setItems([mockItem]));
    expect(actual.items).toEqual([mockItem]);
  });
});
