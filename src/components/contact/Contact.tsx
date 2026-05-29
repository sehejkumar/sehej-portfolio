export default function Contact() {
  return (
    <section id="contact" className="grid md:grid-cols-2" style={{ borderTop: '0.5px solid rgba(255,255,255,0.08)' }}>
      <div className="px-8 md:px-16 py-20" style={{ borderRight: '0.5px solid rgba(255,255,255,0.08)' }}>
        <h2 className="text-3xl font-medium mb-3 tracking-tight">let&apos;s build something.</h2>
        <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: '#888780' }}>
          Seeking fall 2026 internships and full-time roles in backend or AI/ML engineering. Graduating December 2026.
        </p>
        <div className="space-y-3">
          {[
            { icon: '✉', label: 'kumarsehej@gmail.com', href: 'mailto:kumarsehej@gmail.com', color: '#7F77DD' },
            { icon: 'in', label: 'linkedin.com/in/sehej-kumar', href: 'https://linkedin.com/in/sehej-kumar', color: '#7F77DD' },
            { icon: 'gh', label: 'github.com/sehejkumar', href: 'https://github.com/sehejkumar', color: '#888780' },
          ].map(({ icon, label, href, color }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 text-xs transition-opacity hover:opacity-70"
              style={{ color }}>
              <span className="font-mono text-xs w-6">{icon}</span>
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center px-8 py-20" style={{ background: '#0a0a0c' }}>
        <div className="text-center space-y-4 p-8 rounded-xl" style={{ border: '0.5px solid rgba(255,255,255,0.1)' }}>
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto font-mono text-sm"
            style={{ background: '#141416', border: '0.5px solid #7F77DD44', color: '#7F77DD' }}
          >
            pdf
          </div>
          <p className="text-xs" style={{ color: '#888780' }}>Sehej Kumar — résumé</p>
          <p className="font-mono text-xs" style={{ color: '#5F5E5A' }}>last updated · May 2026</p>
          
          <a
            href="/resume.pdf"
            download
            className="inline-block text-xs px-5 py-2 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{ background: '#7F77DD', color: '#fff' }}
          >
            download pdf
          </a>
        </div>
      </div>
    </section>
  )
}