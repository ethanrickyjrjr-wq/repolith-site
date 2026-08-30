import { Btn, CopyBlock, Section } from '../ui'
import { INSTALL, LINKS, VERSION } from '../links'

export default function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden="true" />
      <Section className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">
          {VERSION} · MIT · Claude Code hooks · same machine, zero infrastructure
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          The coordination layer for parallel AI coding agents.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Run two or three Claude Code sessions on the same repo without silent overwrites or duplicated work.
          repolith catches overlapping plans before the first edit, claims a file on first touch, and auto-resumes
          the waiting session the moment the holder commits. Plus monorepo ergonomics for multi-repo workspaces.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="sm:w-[340px]">
            <CopyBlock text={INSTALL} />
          </div>
          <div className="flex gap-3">
            <Btn href={LINKS.github} primary>
              View on GitHub
            </Btn>
            <Btn href="#how">How it works</Btn>
          </div>
        </div>

        <figure className="mt-12">
          <div className="overflow-hidden rounded-xl border border-line bg-bg-2 shadow-[0_30px_80px_-30px_rgba(91,141,239,0.35)]">
            <video
              className="block w-full"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Two terminal panes. Session A edits app/src/auth.ts and claims it. Session B tries the same file and is denied with A named as the holder. B runs repolith claim wait. A commits; B acquires the file and its edit lands."
            >
              <source src="./demo.webm" type="video/webm" />
              <source src="./demo.mp4" type="video/mp4" />
              <img src="./demo.gif" alt="repolith demo: collision, deny, auto-resume" />
            </video>
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-ink-3">
            Real <code className="font-mono text-ink-2">repolith</code> from npm, nothing mocked.{' '}
            <code className="font-mono text-ink-2">edit</code> is a 10-line shell wrapper that feeds{' '}
            <code className="font-mono text-ink-2">repolith edit-hook</code> the exact JSON payload Claude Code's Edit tool sends.
            Session ids are A/B instead of UUIDs for legibility.{' '}
            <a href={LINKS.demoReadme} target="_blank" rel="noreferrer" className="text-ink-2 underline decoration-line-2 underline-offset-4 hover:text-ink">
              Tape + re-render instructions
            </a>
            .
          </figcaption>
        </figure>
      </Section>
    </div>
  )
}
