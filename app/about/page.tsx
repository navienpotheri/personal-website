import { about } from '../../lib/content'

export const metadata = { title: 'About · Navien Potheri' }

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <span className="sticker">who is this guy</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">{about.headline}</h1>
      </header>
      <div className="card space-y-5 p-6 text-lg leading-8 text-neutral-800">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  )
}
