import StatsCards from "@/components/dashboard/StatsCards";
import FiltersPanel from "@/components/dashboard/FiltersPanel";
import InventoryTable from "@/components/dashboard/InventoryTable";

export default function DashboardPage() {
  return (
    <main className="min-h-screen pb-12">
      <header className="bg-white border-b border-gray-200 py-6 mb-8 sticky top-0 z-10 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Intelligent Inventory Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Real-time monitoring & warehouse optimization
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6">
        <StatsCards />
        <FiltersPanel />
        <InventoryTable />
      </div>
    </main>
  );
}
