import { useState, type FormEvent } from 'react'
import { Eyebrow, H2, Lede, Section } from '../ui'
import { LINKS } from '../links'

type State = { s: 'idle' } | { s: 'sending' } | { s: 'ok' } | { s: 'err'; msg: string }

export default function Waitlist() {
  const [state, setState] = useState<State>({ s: 'idle' })

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setState({ s: 'sending' })
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), company: data.get('company') }),
      })
      if (r.ok) {
        setState({ s: 'ok' })
        form.reset()
        return
      }
      if (r.status === 503) {
        setState({ s: 'err', msg: 'The waitlist isn\'t wired up yet. Open a GitHub issue titled "hosted tier" instead — that counts.' })
        return
      }
      const j = (await r.json().catch(() => ({}))) as { error?: string }
      setState({ s: 'err', msg: j.error ?? `Something failed (${r.status}). Try again or open an issue.` })
    } catch {
      setState({ s: 'err', msg: 'Network error. Try again or open an issue.' })
    }
  }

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
              <a href={LINKS.issues} target="_blank" rel="noreferrer" className="underline decoration-line-2 underline-offset-4">Issues →</a>
            </span>
          )}
          {state.s === 'idle' && <span className="text-ink-3">One email. Used for exactly this, nothing else.</span>}
        </p>
      </div>
    </Section>
  )
}
