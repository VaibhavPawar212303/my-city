# C Code Lab

Static site (no build step).

- `/` landing page: `index.html`
- `/play` the game: `play/index.html`
- `vercel.json` clean URLs + basic headers

## Deploy to Vercel
1. Open a terminal in this folder.
2. `npx vercel` (first time: log in, accept defaults, framework "Other", no build command, output directory `.`)
3. `npx vercel --prod` to publish.

Or push this folder to GitHub and import it at vercel.com/new (Framework Preset: Other).
