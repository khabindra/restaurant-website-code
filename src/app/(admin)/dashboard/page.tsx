import StatCard from "@/components/admin/StatCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Dashboard</h1>
        <p className="mt-1 text-stone-500">Welcome back. Here's what's happening today.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Reservations Today" value="12" />
        <StatCard title="Messages This Week" value="27" />
        <StatCard title="Menu Items" value="48" />
        <StatCard title="Gallery Images" value="120" />
      </div>
    </div>
  );
}