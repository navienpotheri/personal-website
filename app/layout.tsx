import './globals.css'
import type { Metadata } from 'next'
import Nav from './components/Nav'

export const metadata: Metadata = {
  title: 'Navien Potheri',
  description: 'Navien Potheri: AI researcher building containment, evaluation, and governance tools for AI agents.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <main className="mx-auto max-w-3xl px-6 py-8 md:py-12">
          <Nav />
          {children}
          <footer className="mt-24 border-t-2 border-dashed border-neutral-400 pt-6 text-xs font-mono text-neutral-500">
            Built with too much coffee and a stubborn belief that computers can learn to understand. ·{' '}
            <a href="https://www.linkedin.com/in/navienpr/" target="_blank" rel="noreferrer" className="hover:text-black">LinkedIn</a>{' · '}
            <a href="https://github.com/navienpotheri" target="_blank" rel="noreferrer" className="hover:text-black">GitHub</a>{' · '}
            <a href="mailto:navien.pr@gmail.com" className="hover:text-black">Email</a>
          </footer>
        </main>
      </body>
    </html>
  )
}
