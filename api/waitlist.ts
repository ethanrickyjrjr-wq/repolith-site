// Vercel Function (Web handler signature). Writes one row to a Supabase table via PostgREST.
// Env (set in Vercel project settings, never committed):
//   SUPABASE_URL               https://<ref>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY  service-role key (server-only; bypasses RLS)
// Table (see README):  waitlist(email text primary key, source text, created_at timestamptz default now())

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })
}

export async function POST(request: Request): Promise<Response> {
  let body: { email?: unknown; company?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return json({ ok: false, error: 'Body must be JSON.' }, 400)
  }

  // Honeypot: real users never fill the hidden field. Pretend success so bots stop retrying.
  if (typeof body.company === 'string' && body.company.length > 0) return json({ ok: true })

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!EMAIL.test(email) || email.length > 254) return json({ ok: false, error: 'That does not look like an email.' }, 400)

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return json({ ok: false, error: 'Waitlist not configured.' }, 503)

  // PostgREST insert; duplicates are ignored so re-submitting is a no-op.
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/waitlist?on_conflict=email`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=ignore-duplicates,return=minimal',
    },
    body: JSON.stringify({ email, source: 'landing' }),
  })

  if (!r.ok) return json({ ok: false, error: 'The store rejected the write. Try again later or open an issue.' }, 502)
  return json({ ok: true })
}

export function GET(): Response {
  return json({ ok: false, error: 'POST an {"email"} here.' }, 405)
}
