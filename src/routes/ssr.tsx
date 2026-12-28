import { randomUUID } from 'node:crypto';
import { createFileRoute } from '@tanstack/solid-router';
import { createServerFn } from '@tanstack/solid-start';

const getServerSnapshot = createServerFn({ method: 'GET' }).handler(async () => {
  return {
    requestId: randomUUID().slice(0, 8),
    renderedAt: new Date().toISOString(),
    runtime: `Node ${process.version}`,
  };
});

export const Route = createFileRoute('/ssr')({
  loader: async () => await getServerSnapshot(),
  component: SsrPage,
});

function SsrPage() {
  const data = Route.useLoaderData();
  return (
    <main data-ssr-request-id={data().requestId}>
      <h1>SSR · TanStack Solid Start</h1>
      <p>Request ID: {data().requestId}</p>
      <p>Rendered At: {data().renderedAt}</p>
      <p>Runtime: {data().runtime}</p>
    </main>
  );
}
