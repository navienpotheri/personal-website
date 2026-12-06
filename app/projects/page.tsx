import { repos } from '../../lib/content'

export const metadata = { title: 'Projects · Navien Potheri' }

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <span className="sticker">things I built</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Projects</h1>
        <p className="max-w-2xl text-neutral-700">Some are polished, some are lab notebooks with a README. Each one links to where it lives.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {repos.map((repo) => {
          const body = (
            <>
              <span className="tag">{repo.tag}</span>
              <h2 className="font-serif text-xl font-semibold">{repo.name}{repo.url ? ' ↗' : ''}</h2>
              <p className="text-sm text-neutral-700">{repo.description}</p>
            </>
          )
          return repo.url ? (
            <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="card block space-y-3 p-5 no-underline">
              {body}
            </a>
          ) : (
            <div key={repo.name} className="card block space-y-3 p-5">
              {body}
            </div>
          )
        })}
      </div>
    </div>
  )
}
