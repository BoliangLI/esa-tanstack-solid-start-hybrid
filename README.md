# ESA Pages TanStack Solid Start Hybrid Example

Zero-config `@tanstack/solid-start` + Nitro v3 hybrid rendering example on ESA Pages (without on-demand revalidation endpoints):

- `/` — Index navigation
- `/ssr` — On-demand SSR with `createServerFn`
- `/ssg` — Build-time SSG (`nitro.prerender.routes: ['/ssg']`)
- `/isr` — Incremental Static Regeneration (`routeRules.isr: 10`, `Cache-Tag: isr-demo`)
- `/actions` — `createServerFn({ method: 'POST' })` with `.validator()` and Cookie state
- `/api/hello` — Server Route (`server.handlers` GET / POST)
