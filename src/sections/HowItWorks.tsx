import type { ReactNode } from 'react'
import { Eyebrow, H2, Lede, Section, Term } from '../ui'

function Step({ n, title, children, term }: { n: string; title: string; children: ReactNode; term: ReactNode }) {
  return (
    <div className="grid gap-6 border-t border-line py-10 md:grid-cols-5 md:gap-10">
      <div className="md:col-span-2 min-w-0">
        <p className="font-mono text-xs text-ink-3">{n}</p>
        <h3 className="mt-2 text-xl font-semibold text-ink">{title}</h3>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2">{children}</div>
      </div>
      <div className="md:col-span-3 min-w-0">{term}</div>
    </div>
  )
}

const C = ({ children }: { children: ReactNode }) => <code className="font-mono text-ink">{children}</code>

export default function HowItWorks() {
  return (
    <Section id="how" className="border-t border-line py-20">
      <Eyebrow>How it works</Eyebrow>
      <H2>Three hooks. No agent cooperation required.</H2>
      <Lede>
        Coordination rides Claude Code's hook surface: <C>PreToolUse</C> on <C>ExitPlanMode</C>, <C>Edit</C>, <C>Write</C>{' '}
        and <C>Bash</C>, plus a <C>SessionStart</C> brief. Capture is by hook, claims are on first touch, the Bash
        backstop is reactive. An agent that never declares anything is still coordinated.
      </Lede>

      <div className="mt-12">
        <Step
          n="01 · plan time"
          title="Catches overlapping plans before anyone edits"
          term={
            <Term title=".claude/settings.json · written by repolith hooks install">
              <span className="m">{'// PreToolUse'}</span>
              {'\n'}
              {'{ '}
              <span className="b">"matcher"</span>: <span className="a">"ExitPlanMode"</span>,{'\n'}
              {'  '}
              <span className="b">"hooks"</span>: [{'{ '}
              <span className="b">"type"</span>: <span className="a">"command"</span>,{'\n'}
              {'             '}
              <span className="b">"command"</span>: <span className="a">"repolith plan-hook"</span>, <span className="b">"timeout"</span>: 20 {'}] }'}
              {'\n\n'}
              <span className="m">{'// what plan-hook does with the plan on stdin:'}</span>
              {'\n'}
              <span className="m">{'//   1. register the plan + its blast radius (files, modules, shared surfaces)'}</span>
              {'\n'}
              <span className="m">{'//   2. compare it against every other active session'}</span>
              {'\n'}
              <span className="m">{'//   3. inject the overlap into this session as additionalContext'}</span>
              {'\n'}
              <span className="m">{'//      — before the first edit lands'}</span>
              {'\n\n'}
              <span className="k">$</span> repolith plan list{'\n'}
              <span className="m">{'# active sessions and their declared blast radius'}</span>
            </Term>
          }
        >
          <p>
            When a session leaves plan mode, the hook registers the plan and its blast radius, compares it against
            every other active session, and injects the overlap into the session's context — same file, same module,
            or a shared surface like <C>types.ts</C>.
          </p>
          <p>
            Sessions that write their scope to a spec or plan file get the same treatment via <C>spec_patterns</C>.
            Overlap only warns, and over-reports on purpose; the edit gate is what blocks.
          </p>
        </Step>

        <Step
          n="02 · edit time"
          title="Gates the file on first touch, resumes on release"
          term={
            <Term title="session B · Edit app/src/auth.ts · verbatim hook output">
              <span className="d">✖ Edit denied</span>
              {'\n'}
              repolith: app/src/auth.ts is being edited by another active session (<span className="k">A</span>, claimed
              just now). Already auto-waited ~6s for it to free up — still held, so this is a longer hold, not a fluke.
              Auto-resume: <span className="a">`repolith claim wait --file app/src/auth.ts --session B`</span> blocks until
              they release (e.g. on commit), then it's yours — retry the edit. Or check `repolith claim list` for a
              [STALE] tag and `repolith claim release --file app/src/auth.ts --stale` if so. Or override now: `repolith
              claim release --file app/src/auth.ts`.
              {'\n\n'}
              <span className="k">$</span> repolith claim wait --file app/src/auth.ts --session B{'\n'}
              <span className="m">{"… A commits · the post-commit hook releases A's claim …"}</span>
              {'\n'}
              <span className="g">Acquired app/src/auth.ts after 9s — it's yours now, retry your edit.</span>
            </Term>
          }
        >
          <p>
            The first session to touch a file claims it. A second live session's <C>Edit</C>/<C>Write</C> of that file
            is <strong className="text-ink">denied</strong> before any bytes change — with the holder named and the
            recovery command in the message.
          </p>
          <p>
            <C>claim wait</C> acquires the file the instant the holder commits or releases. FIFO, so nobody starves;
            mutual waits surface as a named deadlock, not a hang. Commands that change files without an Edit (
            <C>sed -i</C>, <C>git checkout</C>, codegen) are fingerprinted before/after and claimed after the fact.
          </p>
        </Step>

        <Step
          n="03 · every touch"
          title="Hands over context, stays honest about liveness"
          term={
            <Term title=".repolith/journal/‹app/src/auth.ts›.jsonl · real shapes, ids shortened">
              {'{'}
              <span className="b">"kind"</span>:<span className="a">"plan"</span>,<span className="b">"msg"</span>:
              <span className="a">"Refresh-token path — implementation plan"</span>,<span className="b">"session_id"</span>:
              <span className="a">"a8748f0d…"</span>,<span className="b">"ts"</span>:<span className="a">"2026-08-06T17:19:02Z"</span>
              {'}'}
              {'\n'}
              {'{'}
              <span className="b">"kind"</span>:<span className="a">"deny"</span>,<span className="b">"msg"</span>:
              <span className="a">"edit blocked — held by a8748f0d…"</span>,<span className="b">"session_id"</span>:
              <span className="a">"2fa8feb5…"</span>,<span className="b">"ts"</span>:<span className="a">"2026-08-06T17:21:40Z"</span>
              {'}'}
              {'\n'}
              {'{'}
              <span className="b">"kind"</span>:<span className="a">"commit"</span>,<span className="b">"msg"</span>:
              <span className="a">"feat(auth): refresh-token path"</span>,<span className="b">"sha"</span>:
              <span className="a">"6c067fb9…"</span>,<span className="b">"ts"</span>:<span className="a">"2026-08-06T17:23:58Z"</span>
              {'}'}
              {'\n'}
              {'{'}
              <span className="b">"kind"</span>:<span className="a">"wait"</span>,<span className="b">"msg"</span>:
              <span className="a">"resumed after 145s — was held by a8748f0d…"</span>,<span className="b">"session_id"</span>:
              <span className="a">"2fa8feb5…"</span>,<span className="b">"ts"</span>:<span className="a">"2026-08-06T17:24:05Z"</span>
              {'}'}
              {'\n\n'}
              <span className="m">{'# shown to the next session the moment it first touches this file;'}</span>
              {'\n'}
              <span className="m">{"# on SessionStart, a catch-up brief summarises what's in flight."}</span>
            </Term>
          }
        >
          <p>
            Notes keyed by file — auto-derived from commits, claims, and plans — are shown to a session the moment it
            first touches something another session has been working on. On resume, a catch-up brief summarises what's
            in flight.
          </p>
          <p>
            Per-session heartbeats separate "busy elsewhere" from "crashed". Stale claims are released only on git
            evidence (file clean, holder already committed). Overriding a claim to unblock one session bars the booted
            session from silently re-taking it.
          </p>
        </Step>
      </div>
    </Section>
  )
}
