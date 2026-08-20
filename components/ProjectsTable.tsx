import { projects } from "@/data/dashboard";

export function ProjectsTable() {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className="border-b border-slate-100 px-6 py-5">
        <p className="text-sm font-medium text-slate-500">Delivery</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-950">Active projects</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr><th className="px-6 py-4">Project</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Progress</th><th className="px-6 py-4 text-right">Value</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map((project) => (
              <tr key={project.name}>
                <td className="px-6 py-5"><div className="font-semibold">{project.name}</div><div className="text-sm text-slate-500">{project.client}</div></td>
                <td className="px-6 py-5">{project.status}</td>
                <td className="px-6 py-5">
                  <div className="flex min-w-40 items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-slate-900" style={{ width: `${project.progress}%` }} /></div>
                    <span className="text-sm text-slate-600">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right font-semibold">{project.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
