export const metrics = [
  { label: "Monthly revenue", value: "£84,260", change: "+12.4%", trend: "up" },
  { label: "Active projects", value: "18", change: "+3 this month", trend: "up" },
  { label: "Lead conversion", value: "31.8%", change: "+4.1%", trend: "up" },
  { label: "Open support items", value: "7", change: "-5 this week", trend: "down" },
] as const;

export const projects = [
  { name: "Aurelis Commerce Refresh", client: "Aurelis", status: "In progress", progress: 78, value: "£12,400" },
  { name: "Velora Lead Platform", client: "Velora", status: "Review", progress: 92, value: "£8,950" },
  { name: "Northline Website System", client: "Northline", status: "In progress", progress: 64, value: "£6,700" },
  { name: "Meridian Advisory Portal", client: "Meridian", status: "Planning", progress: 28, value: "£9,200" },
] as const;

export const activities = [
  { title: "Proposal approved", detail: "Velora Lead Platform", time: "18 min ago" },
  { title: "New enquiry received", detail: "Website redesign — property sector", time: "52 min ago" },
  { title: "Milestone completed", detail: "Aurelis Commerce Refresh", time: "2 hrs ago" },
  { title: "QA issue resolved", detail: "Mobile navigation breakpoint", time: "4 hrs ago" },
] as const;

export const revenueBars = [34, 48, 42, 61, 54, 72, 65, 88, 76, 92, 84, 100] as const;
