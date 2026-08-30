# repolith-site

Landing page for [repolith](https://github.com/ethanrickyjrjr-wq/repolith) — the coordination layer for parallel AI coding agents.

Vite 8 + React 19 + Tailwind 4, static-first, deployed on Vercel. No third-party scripts, fonts, or trackers: the page makes zero external requests.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build → dist/
```

## Assets

`public/demo.{webm,mp4,gif}` and `public/logo*.{svg,png}` are copied from the product repo's `assets/`. Re-render the demo there (`cd assets/demo && vhs demo.tape`) and copy the outputs over.

## Proof section

`src/sections/Proof.tsx` carries numbers read from the author's live `.repolith/` store on 2026-08-30. Update the `RAW` daily series and the stat tiles by hand when refreshing; the page does not read anything live.

## Waitlist (`api/waitlist.ts`)

A Vercel Function (Web handler) that inserts into a Supabase table over PostgREST. Until the two env vars exist the endpoint returns `503` and the form tells the visitor to open a GitHub issue instead.

1. Supabase SQL:
   ```sql
   create table public.waitlist (
     email      text primary key,
     source     text,
     created_at timestamptz not null default now()
   );
   alter table public.waitlist enable row level security;   -- no policies: only the service key can read/write
   ```
2. Vercel project env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (Production + Preview).

## Deploy

```bash
vercel          # preview
vercel --prod   # production — only on explicit go-ahead
```
