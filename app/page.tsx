import Link from 'next/link'
import Image from 'next/image'
import profilePhoto from './profile.png'
import { hero, currently, essays, research, manuscripts, books } from '../lib/content'

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row">
        <div className="max-w-xl space-y-6">
          <span className="sticker">lab notebook · vol. 1 · entry 001</span>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            <span className="squiggle">{hero.headline}</span>
          </h1>
          <p className="text-lg leading-relaxed text-neutral-700">{hero.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-sm">
            <Link href="/research" className="card px-4 py-2 no-underline">Read the research →</Link>
            <a href="mailto:navien.pr@gmail.com?subject=Hello%20from%20the%20website" className="card px-4 py-2 no-underline">Say hi ✉</a>
          </div>
        </div>

        <div className="mx-auto shrink-0 -rotate-3 md:mx-0">
          <div className="card relative h-44 w-44 overflow-hidden p-1 md:h-52 md:w-52">
            <Image src={profilePhoto} alt="Navien Potheri" className="object-cover" priority fill />
          </div>
          <div className="mt-3 rotate-2 text-center font-mono text-xs text-neutral-600">me, probably thinking about models</div>
        </div>
      </section>

      <section className="card tape space-y-3 p-6">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> Currently
        </div>
        <ul className="space-y-2 text-neutral-800">
          {currently.map((item) => (
            <li key={item} className="flex gap-2"><span className="text-[#ff5a36]">→</span>{item}</li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <Link href="/research" className="card block p-5 no-underline">
          <p className="font-mono text-xs uppercase">Research</p>
          <p className="mt-2 font-serif text-3xl">{research.length} projects</p>
          <p className="mt-1 text-sm text-neutral-600">{manuscripts.length} manuscripts, one containment benchmark, one agent society.</p>
        </Link>
        <Link href="/writing" className="card block p-5 no-underline">
          <p className="font-mono text-xs uppercase">Writing</p>
          <p className="mt-2 font-serif text-3xl">{essays.length} essays</p>
          <p className="mt-1 text-sm text-neutral-600">Long-form notes on world models, continuity, and open-world failure.</p>
        </Link>
        <Link href="/books" className="card block p-5 no-underline">
          <p className="font-mono text-xs uppercase">Books</p>
          <p className="mt-2 font-serif text-3xl">{books.length} on the shelf</p>
          <p className="mt-1 text-sm text-neutral-600">What I keep rereading and why it matters to the work.</p>
        </Link>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl">Latest essays <span className="sticker ml-2">pinned</span></h2>
        <div className="space-y-4">
          {essays.slice(0, 3).map((essay) => (
            <Link key={essay.slug} href={`/writing/${essay.slug}`} className="card block p-5 no-underline">
              <p className="font-mono text-xs text-neutral-500">{essay.rank}</p>
              <p className="mt-1 font-medium">{essay.title}</p>
            </Link>
          ))}
        </div>
        <Link href="/writing" className="font-mono text-sm underline">all essays →</Link>
      </section>
    </div>
  )
}
