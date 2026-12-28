import * as Solid from 'solid-js';
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/solid-router';
import { HydrationScript } from 'solid-js/web';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ESA Pages · TanStack Solid Start Hybrid' },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HydrationScript />
        <HeadContent />
      </head>
      <body style={{ 'font-family': 'system-ui, sans-serif', margin: '0 auto', 'max-width': '820px', padding: '24px' }}>
        <nav style={{ display: 'flex', gap: '16px', 'margin-bottom': '24px', 'flex-wrap': 'wrap' }}>
          <Link to="/">Home</Link>
          <Link to="/ssr">SSR</Link>
          {/* Load the prerendered or cached HTML so the browser doesn't generate a new snapshot. */}
          <Link to="/ssg" reloadDocument>SSG</Link>
          <Link to="/isr" reloadDocument>ISR</Link>
          <Link to="/actions">Actions</Link>
        </nav>
        <Solid.Suspense>
          <Outlet />
        </Solid.Suspense>
        <Scripts />
      </body>
    </html>
  );
}
