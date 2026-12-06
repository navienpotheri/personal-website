import Link from 'next/link'
import { notFound } from 'next/navigation'
import { essays } from '../../../lib/content'

export function generateStaticParams() {
  return essays.map((e) => ({ slug: e.slug }))
}

export default async function EssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const essay = essays.find((e) => e.slug === slug)
  if (!essay) notFound()

  return (
    <article className="space-y-8">
      <Link href="/writing" className="font-mono text-sm underline">← all essays</Link>
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="tag">{essay.category}</span>
          <span className="tag">{essay.date}</span>
        </div>
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight">{essay.title}</h1>
        <p className="text-xs font-mono text-[#ff5a36]">{essay.rank}</p>
      </header>
      <div className="card space-y-4 p-6 text-lg leading-8 text-neutral-800">
        {essay.body ? (
          essay.body.map((p, i) => <p key={i}>{p}</p>)
        ) : (
          <>
            <p className="font-medium">The short version:</p>
            <p>{essay.summary}</p>
            <p className="text-sm font-mono text-neutral-500">Full text isn't on the site yet. It's coming, and it'll be better than this teaser.</p>
          </>
        )}
      </div>
    </article>
  )
}
