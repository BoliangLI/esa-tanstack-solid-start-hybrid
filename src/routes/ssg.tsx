import { createFileRoute } from '@tanstack/solid-router';

const BUILT_AT = new Date().toISOString();

export const Route = createFileRoute('/ssg')({
  loader: () => ({ builtAt: BUILT_AT }),
  component: SsgPage,
});

function SsgPage() {
  const data = Route.useLoaderData();
  return (
    <main data-ssg-built-at={data().builtAt}>
      <h1>SSG · Prerendered Static Route</h1>
      <p>Built At: {data().builtAt}</p>
    </main>
  );
}
