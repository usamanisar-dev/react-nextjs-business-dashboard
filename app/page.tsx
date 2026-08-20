import { ActivityFeed } from "@/components/ActivityFeed";
import { MetricCard } from "@/components/MetricCard";
import { ProjectsTable } from "@/components/ProjectsTable";
import { RevenueChart } from "@/components/RevenueChart";
import { StateShowcase } from "@/components/StateShowcase";
import { metrics } from "@/data/dashboard";

const nav = ["Overview", "Projects", "Leads", "Finance", "Reports"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f6f8]">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-slate-200 bg-[#111827] p-6 text-white lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-sm font-black text-slate-950">N</div>
            <div><div className="font-semibold">Northstar</div><div className="text-xs text-slate-400">Operations</div></div>
          </div>
          <nav className="mt-12 space-y-2">
            {nav.map((item, index) => (
              <button key={item} className={[
                "w-full rounded-2xl px-4 py-3 text-left text-sm font-medium",
                index === 0 ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10"
              ].join(" ")}>{item}</button>
            ))}
          </nav>
          <div className="mt-12 rounded-3xl bg-white/10 p-5">
            <p className="text-sm font-semibold">System status</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">All services operational. Last sync 4 minutes ago.</p>
            <div className="mt-4 h-2 rounded-full bg-emerald-400" />
          </div>
        </aside>

        <section className="min-w-0 p-4 sm:p-6 xl:p-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">Thursday, 20 August</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Operations overview</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">Export</button>
              <button className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white">+ New project</button>
            </div>
          </header>

          <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
            <RevenueChart />
            <ActivityFeed />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
            <ProjectsTable />
            <StateShowcase />
          </section>
        </section>
      </div>
    </main>
  );
}
