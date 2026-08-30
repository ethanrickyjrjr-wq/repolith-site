import { useState, type FormEvent } from 'react'
import { Eyebrow, H2, Lede, Section } from '../ui'

// Static hosting (GitHub Pages) has no backend, so the default signal is a public GitHub issue.
// Set VITE_WAITLIST_URL to a POST endpoint (see api/waitlist.ts) to switch to email capture.
const ENDPOINT = import.meta.env.VITE_WAITLIST_URL as string | undefined

const ISSUE_URL =
  'https://github.com/ethanrickyjrjr-wq/repolith/issues/new?' +
  new URLSearchParams({
    title: 'Hosted tier: my team needs cross-machine coordination',
    body: [
      '<!-- One line each is plenty. This issue is the waitlist. -->',
      '',
      '**Team size / number of parallel sessions:**',
      '**Where the machines are (laptops, CI, cloud dev boxes):**',
      '**What breaks today:**',
    ].join('\n'),
  }).toString()

type State = { s: 'idle' } | { s: 'sending' } | { s: 'ok' } | { s: 'err'; msg: string }

function EmailForm({ endpoint }: { endpoint: string }) {
  const [state, setState] = useState<State>({ s: 'idle' })

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setState({ s: 'sending' })
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), company: data.get('company') }),
      })
      if (r.ok) {
        setState({ s: 'ok' })
        form.reset()
        return
      }
      const j = (await r.json().catch(() => ({}))) as { error?: string }
      setState({ s: 'err', msg: j.error ?? `Something failed (${r.status}). Open an issue instead.` })
    } catch {
      setState({ s: 'err', msg: 'Network error. Open an issue instead.' })
    }
  }

  return (
    <>
      <form onSubmit={submit} className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="flex-1 rounded-lg border border-line-2 bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-3 focus:border-blue focus:outline-none"
        />
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={state.s === 'sending'}
          className="rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-white disabled:opacity-60"
        >
          {state.s === 'sending' ? 'Sending…' : 'Join the waitlist'}
        </button>
      </form>
      <p className="mt-3 min-h-5 text-sm" aria-live="polite">
        {state.s === 'ok' && <span className="text-ok">You're on it. No newsletter — you hear from us when there's something to try.</span>}
        {state.s === 'err' && (
          <span className="text-amber">
            {state.msg}{' '}
            <a href={ISSUE_URL} target="_blank" rel="noreferrer" className="underline decoration-line-2 underline-offset-4">Issue →</a>
          </span>
        )}
        {state.s === 'idle' && <span className="text-ink-3">One email. Used for exactly this, nothing else.</span>}
      </p>
    </>
  )
}

function IssueCta() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href={ISSUE_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-white"
      >
        Open a "hosted tier" issue on GitHub
      </a>
      <p className="text-sm text-ink-3">
        The issue tracker is the waitlist — public on purpose. Three lines about your setup is plenty.
      </p>
    </div>
  )
}

export default function Waitlist() {
  return (
    <Section id="waitlist" className="border-t border-line py-20">
      <div className="rounded-2xl border border-line bg-bg-2 p-8 sm:p-12">
        <Eyebrow>Hosted team tier · not built yet</Eyebrow>
        <H2>Need sessions on different machines to see each other?</H2>
        <Lede>
          Today the store is a directory on one machine. A hosted store — same hooks, same CLI, the backend becomes a
          config switch in <code className="font-mono text-ink">repolith.toml</code> — is the next thing, and it gets
          built when enough people ask. This is where you ask.
        </Lede>
        {ENDPOINT ? <EmailForm endpoint={ENDPOINT} /> : <IssueCta />}
      </div>
    </Section>
  )
}
