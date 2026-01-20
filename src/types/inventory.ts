export type Category = "Electronics" | "Fashion" | "Home" | "Books" | "Beauty" | "Sports";
export type Warehouse = "India" | "USA" | "Germany" | "Singapore";
export type Status = "In Stock" | "Low Stock" | "Out of Stock";

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: Category;
  warehouse: Warehouse;
  stock: number; // 0–500
  reorderLevel: number; // 5–100
  price: number; // 10–2000
  status: Status;
  supplier: string;
  lastUpdated: string; // ISO date
  tags?: string[];
  accessibility_label?: string;
}

export interface InventoryResponse {
  total: number;
  page: number;
  limit: number;
  data: InventoryItem[];
}

export interface FiltersState {
  categories: Category[];
  warehouses: Warehouse[];
  statuses: Status[];
  stockRange: [number, number];
  priceRange: [number, number];
  lastUpdatedWithinDays: 7 | 30 | 90 | null;
  searchQuery: string;
  sortBy: keyof InventoryItem;
  sortOrder: "asc" | "desc";
}
