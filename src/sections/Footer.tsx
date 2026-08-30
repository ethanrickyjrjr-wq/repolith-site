import { LINKS, VERSION } from '../links'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2.5">
          <img src="./logo.svg" alt="" width={20} height={20} className="rounded" />
          <span className="text-ink-2">repolith {VERSION}</span>
          <span>· MIT © Ricky Cooper</span>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 sm:ml-auto">
          <a className="hover:text-ink" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-ink" href={LINKS.npm} target="_blank" rel="noreferrer">npm</a>
          <a className="hover:text-ink" href={LINKS.vscode} target="_blank" rel="noreferrer">VS Code Marketplace</a>
          <a className="hover:text-ink" href={LINKS.changelog} target="_blank" rel="noreferrer">Changelog</a>
          <a className="hover:text-ink" href={LINKS.issues} target="_blank" rel="noreferrer">Issues</a>
        </nav>
      </div>
    </footer>
  )
}
