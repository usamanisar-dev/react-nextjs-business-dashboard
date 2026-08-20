import { revenueBars } from "@/data/dashboard";

export function RevenueChart() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Revenue trend</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">Last 12 months</h2>
        </div>
        <div className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white">£684k total</div>
      </div>
      <div className="mt-8 flex h-56 items-end gap-2 rounded-2xl bg-slate-50 p-4">
        {revenueBars.map((height, index) => (
          <div key={index} className="flex flex-1 items-end">
            <div className="w-full rounded-t-xl bg-slate-900" style={{ height: `${height}%` }} />
          </div>
        ))}
      </div>
    </section>
  );
}
