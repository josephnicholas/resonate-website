# Single-page app with TanStack Router, not a static multi-page site

The site is being converted from static HTML/Bootstrap to React/TypeScript/Vite. We chose a client-rendered SPA with TanStack Router (file-based routing) over a Vite multi-page build mirroring today's separate `index`/`about`/`contact` HTML files, on the user's explicit direction. This means GitHub Pages needs a `404.html`-based SPA fallback for direct-URL loads of any route other than `/`, since GitHub Pages has no native client-side routing support.

## Considered Options

A Vite multi-page build (one entry point per HTML page, no routing library) was recommended instead, since this is a small content-only brochure site where a SPA's main benefits — client-side navigation, shared app shell state — don't clearly outweigh the added deployment complexity. Rejected in favor of the SPA.

## Amendment (November 2026): per-page entry points

With only `404.html` behind them, every page but `/` was served with an HTTP 404 status even though the app rendered it correctly, which keeps those pages from being indexed reliably. The build now also writes a copy of `index.html` for each page in the route registry (`about.html`, `services/group-therapy.html`, …), which GitHub Pages serves with a 200. `/services` is also a directory, so it gets `services/index.html` too; whichever of the two Pages resolves it to, the app loads and renders the page (the router accepts `/services/`). `404.html` stays as the fallback for unknown URLs. This is still a single SPA — each file is the same app shell, not a separately built page — so the decision above stands.
