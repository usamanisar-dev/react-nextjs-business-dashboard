import { activities } from "@/data/dashboard";

export function ActivityFeed() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <p className="text-sm font-medium text-slate-500">Team activity</p>
      <h2 className="mt-1 text-xl font-semibold text-slate-950">Latest updates</h2>
      <div className="mt-6 space-y-5">
        {activities.map((item) => (
          <div key={`${item.title}-${item.time}`} className="flex gap-4">
            <div className="mt-1 h-9 w-9 shrink-0 rounded-2xl bg-slate-900" />
            <div className="min-w-0">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-1 truncate text-sm text-slate-500">{item.detail}</p>
              <p className="mt-1 text-xs text-slate-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
