import { useState, type ReactNode } from 'react'

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">{children}</p>
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{children}</h2>
}

export function Lede({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">{children}</p>
}

export function Term({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-xl border border-line bg-bg-2 ${className}`}>
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2">
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="ml-2 font-mono text-[11px] text-ink-3">{title}</span>
      </div>
      <pre className="term overflow-x-auto px-4 py-3.5 whitespace-pre-wrap [overflow-wrap:anywhere] text-ink-2">{children}</pre>
    </div>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-bg-3 px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{children}</code>
}

export function CopyBlock({ text }: { text: string }) {
  const [done, setDone] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch {
      // clipboard unavailable — the text is still selectable
    }
  }
  return (
    <div className="flex items-stretch overflow-hidden rounded-lg border border-line bg-bg-2">
      <span className="select-none px-3.5 py-2.5 font-mono text-sm text-ink-3">$</span>
      <span className="flex-1 py-2.5 pr-3 font-mono text-sm text-ink">{text}</span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy install command"
        className="border-l border-line px-3.5 font-mono text-xs text-ink-2 transition hover:bg-bg-3 hover:text-ink"
      >
        {done ? 'copied' : 'copy'}
      </button>
    </div>
  )
}

export function Btn({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  const base = 'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition'
  const cls = primary
    ? `${base} bg-ink text-bg hover:bg-white`
    : `${base} border border-line-2 text-ink hover:border-ink-3 hover:bg-bg-3`
  const ext = href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} className={cls} {...ext}>
      {children}
    </a>
  )
}
