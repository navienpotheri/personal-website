import { books } from '../../lib/content'

export const metadata = { title: 'Books · Navien Potheri' }

export default function BooksPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <span className="sticker">the shelf</span>
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Books</h1>
        <p className="max-w-2xl text-neutral-700">The books I keep rereading, and why each one matters to the work.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {books.map((book) => (
          <div key={book.title} className="card flex items-start gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={book.cover} alt={`Cover of ${book.title}`} className="h-36 w-24 shrink-0 border border-neutral-300 object-cover" />
            <div className="min-w-0 space-y-1">
              <h2 className="font-serif text-lg font-semibold leading-snug">{book.title}</h2>
              <p className="font-mono text-xs text-neutral-500">{book.author}</p>
              <p className="pt-2 text-sm text-neutral-700">{book.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
