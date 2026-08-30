import { Eyebrow, H2, Lede, Section } from '../ui'

const rows: [string, string, string, string, string][] = [
  ['Catches conflicts', 'at merge', '—', 'before edit, if every agent declares', 'before edit, and on first touch'],
  ['Blocks a collision', 'no', 'no', 'no (advisory by design)', 'yes — edit gate + Bash backstop'],
  ['Needs agent cooperation', '—', '—', 'yes (must publish intent)', 'no — hooks capture it'],
  ['Scope', 'one repo', 'one session', 'one repo', 'N repos, N sessions'],
  ['Context handoff', '—', 'task list + mailbox', 'provenance', 'journal + read-before-touch + catch-up brief'],
]

export default function Compare() {
  return (
    <Section className="border-t border-line py-20">
      <Eyebrow>How this compares</Eyebrow>
      <H2>Prevention, not deferral.</H2>
      <Lede>
        Every other answer to parallel agents either moves the conflict to merge time or asks every agent to politely
        announce itself first. repolith does neither.
      </Lede>
      <div className="mt-8 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="bg-bg-2 text-left text-xs uppercase tracking-[0.12em] text-ink-3">
              <th className="px-4 py-3 font-medium"></th>
              <th className="px-4 py-3 font-medium">Worktree isolation</th>
              <th className="px-4 py-3 font-medium">Native agent teams</th>
              <th className="px-4 py-3 font-medium">Advisory intent protocols</th>
              <th className="px-4 py-3 font-medium text-teal">repolith</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, a, b, c, d]) => (
              <tr key={k} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-ink">{k}</td>
                <td className="px-4 py-3 text-ink-2">{a}</td>
                <td className="px-4 py-3 text-ink-2">{b}</td>
                <td className="px-4 py-3 text-ink-2">{c}</td>
                <td className="px-4 py-3 font-medium text-ink">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">"Native agent teams" = Claude Code's built-in teams. "Advisory intent protocols" = declare-first tools such as foremerge.</p>
    </Section>
  )
}
