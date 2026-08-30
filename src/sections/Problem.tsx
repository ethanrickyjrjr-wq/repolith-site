import { Eyebrow, H2, Lede, Section } from '../ui'

export default function Problem() {
  return (
    <Section className="border-t border-line py-20">
      <Eyebrow>The problem</Eyebrow>
      <H2>Isolation defers the conflict. Coordination prevents it.</H2>
      <Lede>
        You run two or three Claude Code sessions on the same repo. Each one plans, each one edits, each one is
        individually correct — and then one overwrites the other's half-finished change, or both do the same work, or
        the merge conflict shows up <em>after</em> both have burned an hour of tokens.
      </Lede>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-bg-2 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-3">The usual answer</p>
          <h3 className="mt-2 text-lg font-semibold text-ink">Worktree isolation</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
            Give each session its own checkout. Nothing collides while they work — and nothing tells them they're
            both rewriting <code className="font-mono text-ink">auth.ts</code>. The conflict is still there; it just
            surfaces at merge time, after the tokens are spent and the two designs have diverged.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-ink-3">
            <li>— catches conflicts: at merge</li>
            <li>— blocks a collision: no</li>
            <li>— knows what the other session is doing: no</li>
          </ul>
        </div>
        <div className="rounded-xl border border-teal/30 bg-bg-2 p-6 shadow-[inset_0_1px_0_0_rgba(54,214,195,0.15)]">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal">repolith</p>
          <h3 className="mt-2 text-lg font-semibold text-ink">Coordinate the sessions instead</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
            Same checkout, shared store. Overlapping plans are surfaced before the first edit. The first session to
            touch a file holds it; the second is denied with the holder named, waits, and resumes the instant the
            holder commits. Nobody needs to remember to declare anything — hooks capture it.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-ink-3">
            <li>— catches conflicts: before edit, and on first touch</li>
            <li>— blocks a collision: <span className="text-ink-2">yes</span> (edit gate + Bash backstop)</li>
            <li>— knows what the other session is doing: journal + read-before-touch</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
