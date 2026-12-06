export const metadata = { title: 'Resume · Navien Potheri' }

export default function ResumePage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="sticker">the official version</span>
          <h1 className="font-serif text-4xl font-semibold tracking-tight">Resume</h1>
        </div>
        <div className="flex gap-3"><a href="/Navien_Potheri_Resume.pdf" target="_blank" rel="noreferrer" className="card px-4 py-2 font-mono text-sm no-underline">Open PDF ↗</a><a href="/Navien_Potheri_Resume.pdf" download className="card px-4 py-2 font-mono text-sm no-underline">Download PDF ↓</a></div>
      </header>
      <iframe src="/Navien_Potheri_Resume.pdf" title="Navien Potheri resume" className="card h-[80vh] w-full bg-white" />
    </div>
  )
}
