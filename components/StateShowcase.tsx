export function StateShowcase() {
  const states = [
    ["Loading", "Skeleton placeholders while data is requested."],
    ["Empty", "Clear next action when no records are available."],
    ["Error", "Recoverable message with retry path."],
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <p className="text-sm font-medium text-slate-500">UI resilience</p>
      <h2 className="mt-1 text-xl font-semibold text-slate-950">Interface states</h2>
      <div className="mt-5 grid gap-3">
        {states.map(([name, note]) => (
          <div key={name} className="rounded-2xl bg-slate-50 p-4">
            <strong className="text-sm">{name}</strong>
            <p className="mt-2 text-sm leading-6 text-slate-500">{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
