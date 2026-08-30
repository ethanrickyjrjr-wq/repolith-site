import { Eyebrow, H2, Lede, Section, Term } from '../ui'
import { LINKS } from '../links'

export default function MultiRepo() {
  return (
    <Section id="multi-repo" className="border-t border-line py-20">
      <Eyebrow>The original repolith · multi-repo workspaces</Eyebrow>
      <H2>Your repos stay repos. Your workspace feels like a monorepo.</H2>
      <Lede>
        Compose independent git repos into one workspace without touching git internals, GitHub, or CI. Shells out to
        system <code className="font-mono text-ink">git</code>; no libgit2, no new object model, no patch theory.
      </Lede>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Term title="repolith.toml">
          [<span className="b">workspace</span>]{'\n'}
          name = <span className="a">"my-workspace"</span>{'\n\n'}
          [[<span className="b">repos</span>]]{'\n'}
          name = <span className="a">"frontend"</span>{'\n'}
          url  = <span className="a">"https://github.com/org/frontend.git"</span>{'\n'}
          path = <span className="a">"packages/frontend"</span>{'\n'}
          ref  = <span className="a">"main"</span>{'\n\n'}
          [[<span className="b">repos</span>]]{'\n'}
          name = <span className="a">"backend"</span>{'\n'}
          url  = <span className="a">"https://github.com/org/backend.git"</span>{'\n'}
          path = <span className="a">"packages/backend"</span>{'\n'}
          ref  = <span className="a">"main"</span>{'\n\n'}
          [<span className="b">coord</span>]{'\n'}
          append_only   = [<span className="a">"SESSION_LOG.md"</span>]     <span className="m">{'# appends don\'t conflict — don\'t gate them'}</span>{'\n'}
          spec_patterns = [<span className="a">"docs/specs/*.md"</span>]    <span className="m">{'# saved spec files register as blast radius'}</span>
        </Term>
        <Term title="every command fans out across all repos in parallel">
          <span className="k">$</span> repolith sync      <span className="m">{'# clone/checkout every repo, write the lockfile'}</span>{'\n'}
          <span className="k">$</span> repolith status    <span className="m">{'# branch · dirty/clean · ahead/behind, per repo'}</span>{'\n'}
          <span className="k">$</span> repolith grep "TODO"{'\n'}
          <span className="k">$</span> repolith exec "npm test"{'\n'}
          <span className="k">$</span> repolith checkout  <span className="m">{'# restore every repo to the locked commit'}</span>{'\n'}
          <span className="k">$</span> repolith bisect --good good.lock.json --test "npm test"{'\n'}
          {'                   '}<span className="m">{'# which repo + commit broke the system'}</span>{'\n'}
          <span className="k">$</span> repolith state --json{'\n'}
          <span className="k">$</span> repolith freeze snap.json   <span className="m">{'# shareable snapshot of the whole system'}</span>{'\n'}
          <span className="k">$</span> repolith open snap.json     <span className="m">{'# reconstruct it exactly, anywhere'}</span>{'\n\n'}
          <span className="m">{'# repolith.lock.json → one atomic workspace hash:'}</span>{'\n'}
          <span className="m">{'# sha256 of sorted "name:commit" lines. If your hash'}</span>{'\n'}
          <span className="m">{'# matches mine, we are on identical code in every repo.'}</span>
        </Term>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ['Atomic workspace hash', 'A single content-ID for the whole multi-repo state. Stamp it in CI, PR descriptions, deploy logs — "what shipped" stops being ambiguous.'],
          ['VS Code extension', 'Repos appear as native sidebar folders via workspace.updateWorkspaceFolders(); cross-repo quick-pick search. No .code-workspace file.'],
          ['Git stays git', 'GitHub stays GitHub, CI stays CI. repolith is a coordinator, not a replacement — remove it and nothing about your repos changes.'],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl border border-line bg-bg-2 p-5">
            <h3 className="font-semibold text-ink">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{d}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-3">
        Extension:{' '}
        <a href={LINKS.vscode} target="_blank" rel="noreferrer" className="text-ink-2 underline decoration-line-2 underline-offset-4 hover:text-ink">
          stanicky.repolith-vscode
        </a>{' '}
        on the VS Code Marketplace.
      </p>
    </Section>
  )
}
