import Link from 'next/link'

const links = [
  { href: '/research', label: 'Research' },
  { href: '/writing', label: 'Writing' },
  { href: '/projects', label: 'Projects' },
  { href: '/books', label: 'Books' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
]

export default function Nav() {
  return (
    <nav className="mb-14 flex flex-wrap items-end justify-between gap-4 pb-3 text-sm">
      <Link href="/" className="wiggle inline-block font-serif text-lg font-semibold no-underline">
        Navien Potheri<span style={{ color: '#e0492f' }}>.</span>
      </Link>
      <div className="flex flex-wrap gap-x-1 gap-y-2 font-mono text-xs">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="tag no-underline hover:text-[#e0492f]">
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
