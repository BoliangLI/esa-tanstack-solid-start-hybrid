import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite';
import { nitro } from 'nitro/vite';
import viteSolid from 'vite-plugin-solid';

export default defineConfig({
  plugins: [
    tanstackStart(),
    nitro({
      routeRules: {
        '/isr': {
          isr: 10,
          headers: {
            'Cache-Tag': 'isr-demo',
          },
        },
        '/api/**': {
          headers: {
            'x-esa-template': 'tanstack-solid-start-hybrid',
          },
        },
      },
      prerender: {
        routes: ['/ssg'],
      },
    }),
    viteSolid({ ssr: true }),
  ],
});
