import { LINKS, VERSION } from '../links'

const anchors = [
  ['#how', 'How it works'],
  ['#proof', 'In use'],
  ['#multi-repo', 'Multi-repo'],
  ['#limits', 'Limits'],
] as const

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="./logo.svg" alt="" width={26} height={26} className="rounded-md" />
          <span className="text-[15px] font-semibold tracking-tight">repolith</span>
          <span className="rounded border border-line px-1.5 py-px font-mono text-[10px] text-ink-3">{VERSION}</span>
        </a>
        <nav className="ml-auto hidden items-center gap-5 text-sm text-ink-2 md:flex">
          {anchors.map(([href, label]) => (
            <a key={href} href={href} className="transition hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4 text-sm md:ml-0">
          <a href={LINKS.npm} target="_blank" rel="noreferrer" className="hidden text-ink-2 transition hover:text-ink sm:inline">
            npm
          </a>
          <a href={LINKS.vscode} target="_blank" rel="noreferrer" className="hidden text-ink-2 transition hover:text-ink sm:inline">
            VS Code
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-line-2 px-2.5 py-1.5 text-ink transition hover:bg-bg-3"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}
