import { Eyebrow, H2, Lede, Section, Term } from '../ui'

export default function Setup() {
  return (
    <Section className="border-t border-line py-20">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2 min-w-0">
          <Eyebrow>Setup</Eyebrow>
          <H2>Three commands.</H2>
          <Lede>
            One-time per workspace. Works for a single repo too. The hooks are merged into{' '}
            <code className="font-mono text-ink">.claude/settings.json</code> idempotently — re-running is safe, and every
            hook exits 0 on any internal failure so coordination can never break your edit or plan flow.
          </Lede>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Then open as many Claude Code sessions as you like in that workspace.
          </p>
        </div>
        <div className="md:col-span-3 min-w-0">
          <Term title="your-workspace · real output">
            <span className="k">$</span> npm i -g repolith{'\n'}
            <span className="k">$</span> repolith init{'\n'}
            <span className="m">{'# creates repolith.toml'}</span>
            {'\n'}
            <span className="k">$</span> repolith hooks install --post-commit{'\n'}
            Wrote 8 hook(s) to .claude/settings.json:{'\n'}
            {'  '}<span className="g">+</span> ExitPlanMode → repolith plan-hook{'\n'}
            {'  '}<span className="g">+</span> Edit → repolith edit-hook{'\n'}
            {'  '}<span className="g">+</span> Write → repolith edit-hook{'\n'}
            {'  '}<span className="g">+</span> Bash → repolith bash-pre-hook{'\n'}
            {'  '}<span className="g">+</span> Bash → repolith bash-post-hook{'\n'}
            {'  '}<span className="g">+</span> Edit → repolith spec-hook{'\n'}
            {'  '}<span className="g">+</span> Write → repolith spec-hook{'\n'}
            {'  '}<span className="g">+</span> SessionStart → repolith session-hook{'\n'}
            Hook command prefix: repolith{'\n'}
            post-commit auto-release:{'\n'}
            {'  '}<span className="g">+</span> app/.git/hooks/post-commit{'\n\n'}
            <span className="m">{'# day to day'}</span>
            {'\n'}
            <span className="k">$</span> repolith plan list      <span className="m">{'# active sessions + declared blast radius'}</span>
            {'\n'}
            <span className="k">$</span> repolith claim list     <span className="m">{'# who holds which file'}</span>
            {'\n'}
            <span className="k">$</span> repolith claim waits    <span className="m">{'# the wait graph — spot deadlocks'}</span>
            {'\n'}
            <span className="k">$</span> repolith claim release --stale   <span className="m">{'# sweep claims git proves are done'}</span>
          </Term>
        </div>
      </div>
    </Section>
  )
}
