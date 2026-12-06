import { research, manuscripts, hackathons, researchInterests, scholarUrl } from '../../lib/content'

export const metadata = { title: 'Research · Navien Potheri' }

export default function ResearchPage() {
  return (
    <div className="space-y-16">
      <header className="space-y-4">
        <span className="sticker">the serious part (mostly)</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Research</h1>
        <p className="max-w-2xl text-lg text-neutral-700">
          I want AI agents to behave even when nobody is watching, and I want to be able to prove it. Most of what I do is building the
          <span className="squiggle"> society, the test, or the tripwire</span> that makes that possible.
        </p>
        <div>
          {scholarUrl ? (
            <a href={scholarUrl} target="_blank" rel="noreferrer" className="card inline-block px-4 py-2 font-mono text-sm no-underline">Google Scholar →</a>
          ) : (
            <span className="card inline-block px-4 py-2 font-mono text-sm text-neutral-500">Google Scholar: coming soon</span>
          )}
        </div>
      </header>

      <section className="space-y-8">
        <h2 className="font-serif text-2xl">Projects</h2>
        {research.map((project) => (
          <div key={project.title} className="window"><div className="window-bar"><span className="dot" /><span className="dot" /><span className="dot" /><span className="ml-2">{project.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.md</span></div><article className="space-y-4 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-serif text-xl font-semibold">{project.title}</h3>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="tag no-underline">source ↗</a>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            {project.highlight && (
              <p className="border-l-4 border-[#ffc93c] pl-3 font-medium">{project.highlight}</p>
            )}
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-700">
              {project.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </article></div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl">Manuscripts</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {manuscripts.map((m) => (
            <div key={m.title} className="card space-y-2 p-5">
              <span className="tag">manuscript</span>
              <p className="font-medium">{m.title}</p>
              <p className="text-sm text-neutral-600">{m.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl">Hackathon detours</h2>
        <ul className="space-y-3">
          {hackathons.map((h) => <li key={h} className="card p-4 text-sm">{h}</li>)}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl">What I'm chasing</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {researchInterests.map((i) => (
            <div key={i.title} className="p-2">
              <p className="font-medium">{i.title}</p>
              <p className="mt-1 text-sm text-neutral-600">{i.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
