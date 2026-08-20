# Northstar Operations Dashboard

A responsive business operations dashboard built as a technical portfolio project with **Next.js, React, TypeScript and Tailwind CSS**.

> **Portfolio note:** This is an independent portfolio build using mock business data. It is not a client system and does not contain production or confidential data.

![Dashboard preview](screenshots/northstar-dashboard.png)

## What this project demonstrates

- Next.js App Router structure
- React component composition
- TypeScript-first data and prop models
- Tailwind CSS responsive layouts
- Reusable KPI / metric cards
- Responsive business data table
- Revenue trend visualization
- Activity feed
- Mobile-first layout behavior
- Loading, empty and error-state design
- Clean separation between data and presentation components

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- HTML5 / CSS3
- Responsive Web Design

## Component structure

```text
react-nextjs-business-dashboard/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ActivityFeed.tsx
│   ├── MetricCard.tsx
│   ├── ProjectsTable.tsx
│   ├── RevenueChart.tsx
│   └── StateShowcase.tsx
├── data/
│   └── dashboard.ts
├── preview/
│   └── index.html
├── screenshots/
│   ├── northstar-dashboard.png
│   └── northstar-cover.png
└── README.md
```

## UX / frontend decisions

### Reusable components
The dashboard is split into small presentational components so cards, tables, charts and state patterns can be reused or replaced independently.

### Responsive hierarchy
The layout uses a two-column desktop shell with a sidebar, then collapses into a single-column content flow on smaller devices.

### Business-focused information design
KPIs, project progress, revenue trend and activity are prioritized by decision-making value rather than decorative complexity.

### Interface states
Loading, empty and error-state patterns are explicitly represented so the interface remains usable when real API data is delayed, missing or unavailable.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Purpose

This repository is part of my frontend development portfolio and demonstrates how I structure responsive React / Next.js business interfaces with reusable components, TypeScript, and maintainable UI patterns.

## Author

**Usama Nisar**  
Website Designer & Developer  
GitHub: `usamanisar-dev`
