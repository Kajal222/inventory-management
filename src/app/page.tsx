"use client";

import StatsCards from "@/components/dashboard/StatsCards";
import FiltersPanel from "@/components/dashboard/FiltersPanel";
import InventoryTable from "@/components/dashboard/InventoryTable";
import { useUrlSync } from "@/hooks/useUrlSync";
import GlobalBatchActionBar from "@/components/dashboard/GlobalBatchActionBar";

export default function DashboardPage() {
  useUrlSync();

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white border-b border-gray-200 py-4 mb-6 sticky top-0 z-20 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Inventory Intelligence
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6">
        <StatsCards />
        
        <div className="flex flex-col lg:flex-row gap-6 mt-6">
          <aside className="w-full lg:w-72 flex-shrink-0">
            <FiltersPanel />
          </aside>
          
          <div className="flex-1 min-w-0">
            <InventoryTable />
          </div>
        </div>
      </div>

      <GlobalBatchActionBar />
    </main>
  );
}
