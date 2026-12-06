import Link from 'next/link'
import { essays } from '../../lib/content'

export const metadata = { title: 'Writing · Navien Potheri' }

export default function WritingPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <span className="sticker">long thoughts, ranked</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Writing</h1>
        <p className="max-w-2xl text-neutral-700">Essays ranked by how much they keep me up at night. Rank 1 is the one I'd argue with anyone about.</p>
      </header>
      <div className="space-y-6">
        {essays.map((essay) => (
          <Link key={essay.slug} href={`/writing/${essay.slug}`} className="card block space-y-2 p-5 no-underline">
            <div className="flex flex-wrap gap-2">
              <span className="tag">{essay.category}</span>
              <span className="tag text-[#ff5a36]">{essay.rank}</span>
            </div>
            <h2 className="font-serif text-lg font-semibold">{essay.title}</h2>
            <p className="text-sm text-neutral-600">{essay.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
