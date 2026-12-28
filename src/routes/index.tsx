import { createFileRoute, Link } from '@tanstack/solid-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <h1>ESA Pages · TanStack Solid Start Hybrid</h1>
      <p>Zero-config @tanstack/solid-start + Nitro v3 hybrid rendering example.</p>
      <ul>
        <li><Link to="/ssr">/ssr — On-demand SSR &amp; createServerFn</Link></li>
        <li><Link to="/ssg" reloadDocument>/ssg — Build-time SSG</Link></li>
        <li><Link to="/isr" reloadDocument>/isr — Nitro routeRules ISR (10s)</Link></li>
        <li><Link to="/actions">/actions — Server Functions with .validator() &amp; Cookie</Link></li>
      </ul>
    </main>
  );
}
