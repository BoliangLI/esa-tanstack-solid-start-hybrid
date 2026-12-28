import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/isr')({
  loader: () => ({
    generationId: crypto.randomUUID().slice(0, 8),
    generatedAt: new Date().toISOString(),
    ttlSeconds: 10,
    tag: 'isr-demo',
  }),
  component: IsrPage,
});

function IsrPage() {
  const data = Route.useLoaderData();
  return (
    <main data-isr-generation-id={data().generationId}>
      <h1>ISR · 10s TTL (tag: {data().tag})</h1>
      <p>Generation ID: {data().generationId}</p>
      <p>Generated At: {data().generatedAt}</p>
    </main>
  );
}
