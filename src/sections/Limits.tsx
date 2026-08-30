import { Eyebrow, H2, Section } from '../ui'

const limits: [string, string][] = [
  ['Cooperative at the client level', 'Coordination rides the client\'s hook surface. Claude Code is wired today; other clients can use the MCP tools directly.'],
  ['Same machine', 'The store is <workspace>/.repolith/. Sessions on different machines don\'t see each other yet — that is what the hosted tier below is for.'],
  ['Path-keyed claims', 'A rename or move is a new file.'],
  ['Plan overlap over-reports on purpose', 'It only warns. The edit gate is what blocks.'],
]

export default function Limits() {
  return (
    <Section id="limits" className="border-t border-line py-20">
      <Eyebrow>Limitations</Eyebrow>
      <H2>Read these before you install.</H2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {limits.map(([t, d]) => (
          <div key={t} className="rounded-xl border border-line bg-bg-2 p-5">
            <h3 className="font-semibold text-ink">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{d}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-3">
        Every hook exits 0 on any internal failure. Coordination is advisory infrastructure; a bug in repolith should never
        block your edit or plan flow. If it does, that's a bug — file it.
      </p>
    </Section>
  )
}
