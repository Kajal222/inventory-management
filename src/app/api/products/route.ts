import { NextResponse } from "next/server";
import { initialInventory } from "@/lib/mockData";

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  const response = {
    total: initialInventory.length,
    page: 1,
    limit: initialInventory.length,
    data: initialInventory.map(item => ({
      ...item,
      tags: ["featured", "new-arrival"],
      accessibility_label: `Product: ${item.name}, SKU: ${item.sku}, Price: $${item.price}, Status: ${item.status}`
    })),
  };

  return NextResponse.json(response);
}
