import { InventoryItem, Category, Warehouse, Status } from "@/types/inventory";
import { calculateStatus } from "./utils";

const CATEGORIES: Category[] = ["Electronics", "Fashion", "Home", "Books", "Beauty", "Sports"];
const WAREHOUSES: Warehouse[] = ["India", "USA", "Germany", "Singapore"];
const SUPPLIERS = [
  "Global Tech Solutions",
  "Elite Apparel Group",
  "Home Essentials Co.",
  "Modern Books Distribution",
  "Radiant Beauty Supplies",
  "Active Sports Equipment",
];

// Simple seeded random to ensure consistency between server and client hydration
let seed = 12345;
function seededRandom() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(seededRandom() * arr.length)];
}

function generateSKU(category: Category, index: number): string {
  return `${category.substring(0, 3).toUpperCase()}-${1000 + index}`;
}

export function generateMockInventory(count: number = 1200): InventoryItem[] {
  // Reset seed for each generation to ensure same results
  seed = 12345;
  const items: InventoryItem[] = [];

  for (let i = 0; i < count; i++) {
    const category = getRandomItem(CATEGORIES);
    const stock = Math.floor(seededRandom() * 501); // 0-500
    const reorderLevel = Math.floor(seededRandom() * 96) + 5; // 5-100
    const price = Math.floor(seededRandom() * 1991) + 10; // 10-2000
    
    // Generate a predictable date
    const date = new Date("2025-01-01");
    date.setDate(date.getDate() + (i % 100)); // Predictable spread

    items.push({
      id: `item-${i}`,
      sku: generateSKU(category, i),
      name: `${category} Product ${i + 1}`,
      category,
      warehouse: getRandomItem(WAREHOUSES),
      stock,
      reorderLevel,
      price,
      status: calculateStatus(stock, reorderLevel),
      supplier: getRandomItem(SUPPLIERS),
      lastUpdated: date.toISOString(),
    });
  }

  return items;
}

export const initialInventory = generateMockInventory(1250);
