type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export function MetricCard({ label, value, change, trend }: MetricCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <strong className="text-3xl tracking-tight text-slate-950">{value}</strong>
        <span className={[
          "rounded-full px-3 py-1 text-xs font-semibold",
          trend === "up" ? "bg-emerald-50 text-emerald-700" : "bg-sky-50 text-sky-700"
        ].join(" ")}>{change}</span>
      </div>
    </article>
  );
}
