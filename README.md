# repolith-site

Landing page for [repolith](https://github.com/ethanrickyjrjr-wq/repolith) — the coordination layer for parallel AI coding agents.

Vite 8 + React 19 + Tailwind 4, static, hosted on GitHub Pages. No third-party scripts, fonts, or trackers: the page makes zero external requests.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build → dist/
```

## Deploy

`.github/workflows/pages.yml` — every push to `main` builds with `SITE_BASE=/repolith-site/` and publishes to
https://ethanrickyjrjr-wq.github.io/repolith-site/.

Custom domain later: add a `CNAME` file to `public/`, remove the `SITE_BASE` env from the workflow (base becomes `/`), and update the `og:image` URL in `index.html`.

## Assets

`public/demo.{webm,mp4,gif}` and `public/logo*.{svg,png}` are copied from the product repo's `assets/`. Re-render the demo there (`cd assets/demo && vhs demo.tape`) and copy the outputs over.

## Proof section

`src/sections/Proof.tsx` carries numbers read from the author's live `.repolith/` store on 2026-08-30. Update the `RAW` daily series and the stat tiles by hand when refreshing (count with `grep -a` — plain grep stops at the first binary-looking line and undercounts).

## Waitlist

Default (no backend): the CTA opens a pre-filled "hosted tier" issue on the product repo — the issue tracker *is* the waitlist.

Optional email capture: deploy `api/waitlist.ts` anywhere that runs Web-handler functions, point it at a Supabase table, and build with `VITE_WAITLIST_URL=https://…/api/waitlist`.

```sql
create table public.waitlist (
  email      text primary key,
  source     text,
  created_at timestamptz not null default now()
);
alter table public.waitlist enable row level security;   -- no policies: only the service key writes
```

Function env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
