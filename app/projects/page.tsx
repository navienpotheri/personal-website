import { repos } from '../../lib/content'

export const metadata = { title: 'Projects · Navien Potheri' }

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <span className="sticker">open source, mostly messy</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Projects</h1>
        <p className="max-w-2xl text-neutral-700">Code I have on GitHub. Some of it is polished, some of it is a lab notebook with a README.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {repos.map((repo) => (
          <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="card block space-y-3 p-5 no-underline">
            <span className="tag">{repo.tag}</span>
            <h2 className="font-mono text-base font-semibold">{repo.name} ↗</h2>
            <p className="text-sm text-neutral-600">{repo.description}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
