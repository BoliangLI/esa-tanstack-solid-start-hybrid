import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/api/hello')({
  server: {
    handlers: {
      GET: async () => {
        return Response.json(
          {
            message: 'hello from tanstack solid start',
            timestamp: new Date().toISOString(),
            runtime: `Node ${process.version}`,
          },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      },
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        return Response.json(
          { received: body, timestamp: new Date().toISOString() },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      },
    },
  },
});
