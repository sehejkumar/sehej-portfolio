'use client'
import dynamic from 'next/dynamic'

const TerminalCanvas = dynamic(() => import('./TerminalCanvas'), { ssr: false })

export default function Hero() {
  return (
    <section className="min-h-screen grid md:grid-cols-2" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
      {/* Left — text */}
      <div className="flex flex-col justify-center px-8 md:px-16 py-24 gap-5" style={{ borderRight: '0.5px solid rgba(255,255,255,0.08)' }}>
        <span className="font-mono text-xs tracking-widest" style={{ color: '#7F77DD' }}>
          sehej kumar · cs @ ut austin
        </span>

        <h1 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">
          Backend &amp; AI<br />
          <span style={{ color: '#7F77DD' }}>engineer</span>
          <span className="animate-pulse" style={{ color: '#7F77DD' }}>_</span>
        </h1>

        <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#888780' }}>
          Production-grade systems, RAG pipelines, and full-stack applications.
          UT Austin CS, graduating December 2026.
        </p>

        <div className="flex gap-3 mt-2 flex-wrap">
          <a
            href="#projects"
            className="text-xs px-4 py-2 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{ background: '#7F77DD', color: '#fff' }}
          >
            view projects
          </a>
          <a
            href="https://github.com/sehejkumar"
            target="_blank"
            rel="noreferrer"
            className="text-xs px-4 py-2 rounded-lg font-medium transition-colors"
            style={{ background: 'transparent', color: '#888780', border: '0.5px solid rgba(255,255,255,0.14)' }}
          >
            github ↗
          </a>
          <a
            href="https://linkedin.com/in/sehej-kumar"
            target="_blank"
            rel="noreferrer"
            className="text-xs px-4 py-2 rounded-lg font-medium transition-colors"
            style={{ background: 'transparent', color: '#888780', border: '0.5px solid rgba(255,255,255,0.14)' }}
          >
            linkedin ↗
          </a>
        </div>
      </div>

      {/* Right — terminal canvas */}
      <div className="relative min-h-64 md:min-h-0" style={{ background: '#0a0a0c' }}>
        <TerminalCanvas />
        <span
          className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs"
          style={{ color: '#3a3a4a' }}
        >
          move cursor · parallax depth
        </span>
      </div>
    </section>
  )
}