import { RoleGate } from "./RoleGate";
import { Sidebar } from "./Sidebar";

export const metadata = { title: "Dashboard | SIYS", robots: { index: false } };

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col gap-3 p-3 md:p-6 lg:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 rounded-[28px] bg-mist p-5 md:p-8">
        <RoleGate>{children}</RoleGate>
      </main>
    </div>
  );
}
