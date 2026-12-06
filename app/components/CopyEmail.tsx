'use client'

import { useState } from 'react'

const EMAIL = 'navien.pr@gmail.com'

export default function CopyEmail() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this email:', EMAIL)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="card cursor-pointer px-4 py-2 font-mono text-sm">
        {copied ? 'Copied ✓' : `Copy email: ${EMAIL}`}
      </button>
      <a href={`mailto:${EMAIL}?subject=Hello%20from%20the%20website`} className="font-mono text-sm underline">
        open mail app →
      </a>
    </div>
  )
}
