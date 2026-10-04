import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardHeader } from "@/components/dashboard";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <DashboardHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
