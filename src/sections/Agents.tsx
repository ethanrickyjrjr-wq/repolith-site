import { Eyebrow, H2, Lede, Section, Term } from '../ui'

export default function Agents() {
  return (
    <Section className="border-t border-line py-20">
      <Eyebrow>For agents · MCP</Eyebrow>
      <H2>Per-agent grants and a hash-chained audit log.</H2>
      <Lede>
        More than one <code className="font-mono text-ink">repolith mcp</code> process can be live against one workspace,
        so each gets its own identity and its own explicit capabilities — not one global write switch.
      </Lede>
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Term title="claude mcp add">
          <span className="k">$</span> claude mcp add repolith -- repolith mcp \{'\n'}
          {'    '}--manifest ./repolith.toml \{'\n'}
          {'    '}--agent-id claude-frontend \{'\n'}
          {'    '}--grants repolith.grants.toml{'\n\n'}
          <span className="m">{'# repolith.grants.toml — absent = read-only, whatever agent-id connects'}</span>{'\n'}
          [<span className="b">agents.claude-frontend</span>]{'\n'}
          checkout = <span className="a">true</span>{'\n\n'}
          [<span className="b">agents.claude-reviewer</span>]{'\n'}
          checkout = <span className="a">false</span>   <span className="m">{'# or omit the agent entirely — same effect'}</span>
        </Term>
        <div className="space-y-4">
          <div className="rounded-xl border border-line bg-bg-2 p-5">
            <h3 className="font-semibold text-ink">Workspace tools</h3>
            <p className="mt-2 font-mono text-[13px] leading-relaxed text-ink-2">
              repolith_state · repolith_status · repolith_grep · repolith_diff · repolith_audit
            </p>
            <p className="mt-2 text-sm text-ink-3">
              <code className="font-mono">repolith_checkout</code> is registered only for an agent-id with{' '}
              <code className="font-mono">checkout = true</code>. <code className="font-mono">exec</code> is never exposed.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-bg-2 p-5">
            <h3 className="font-semibold text-ink">Coordination tools (always on)</h3>
            <p className="mt-2 font-mono text-[13px] leading-relaxed text-ink-2">
              repolith_register_plan · repolith_compare_plans · repolith_list_active · repolith_claim · repolith_check ·
              repolith_release · repolith_list_claims · repolith_wait_claim
            </p>
          </div>
          <div className="rounded-xl border border-line bg-bg-2 p-5">
            <h3 className="font-semibold text-ink">repolith.audit.jsonl</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Every tool call — read or write, success or failure — is appended as a hash-chained entry. Rewriting or
              dropping a past line breaks the chain from that point on, which <code className="font-mono">repolith_audit</code>{' '}
              reports as <code className="font-mono">verified: false</code> plus the line it broke at. It catches tampering
              after the fact; it does not stop two separate processes racing on the same file.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
