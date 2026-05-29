'use client'
import { experiences } from '@/data/experience'

export default function Experience() {
  return (
    <section id="experience" className="px-8 md:px-16 py-20" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between mb-10">
        <span className="font-mono text-xs tracking-widest" style={{ color: '#5F5E5A' }}>experience</span>
        <span className="font-mono text-xs" style={{ color: '#5F5E5A' }}>0{experiences.length} roles</span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {experiences.map((exp) => {
          const accent = exp.color === 'purple' ? '#7F77DD' : '#1D9E75'
          const tagBg = exp.color === 'purple' ? '#1a1830' : '#04342C'
          const tagColor = exp.color === 'purple' ? '#AFA9EC' : '#5DCAA5'
          const tagBorder = exp.color === 'purple' ? '#7F77DD33' : '#1D9E7544'

          return (
            <div
              key={exp.id}
              className="relative rounded-xl p-5 overflow-hidden"
              style={{ background: '#141416', border: '0.5px solid rgba(255,255,255,0.08)' }}
            >
              <div
                className="absolute top-0 left-0 w-0.5 h-full"
                style={{ background: accent }}
              />
              <p className="font-mono text-xs mb-2" style={{ color: '#5F5E5A' }}>{exp.period}</p>
              <p className="text-sm font-medium mb-1">{exp.role}</p>
              <p className="text-xs mb-4" style={{ color: accent }}>{exp.company} · {exp.location}</p>
              <ul className="space-y-2">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="text-xs pl-4 relative leading-relaxed" style={{ color: '#888780' }}>
                    <span className="absolute left-0 top-0.5 text-xs" style={{ color: '#5F5E5A' }}>→</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2 mt-4 flex-wrap">
                {exp.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs px-2 py-0.5 rounded"
                    style={{ background: tagBg, color: tagColor, border: `0.5px solid ${tagBorder}` }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}