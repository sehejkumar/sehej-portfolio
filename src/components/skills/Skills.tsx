'use client'
import { useEffect, useRef, useState } from 'react'
import { skillCategories } from '@/data/skills'

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} className="px-8 md:px-16 py-20" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between mb-10">
        <span className="font-mono text-xs tracking-widest" style={{ color: '#5F5E5A' }}>technical skills</span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {skillCategories.map((cat) => {
          const color = cat.color === 'purple' ? '#7F77DD' : '#1D9E75'
          return (
            <div key={cat.id} className="rounded-xl p-5" style={{ background: '#141416', border: '0.5px solid rgba(255,255,255,0.08)' }}>
              <p className="font-mono text-xs tracking-widest mb-4" style={{ color: '#5F5E5A' }}>{cat.label}</p>
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <span className="text-xs min-w-27.5" style={{ color: '#D3D1C7' }}>{skill.name}</span>
                    <div className="flex-1 h-px rounded-full" style={{ background: '#1e1e22' }}>
                      <div
                        className="h-px rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: visible ? `${skill.level}%` : '0%',
                          background: color,
                          transitionDelay: visible ? '200ms' : '0ms',
                        }}
                      />
                    </div>
                    <span className="font-mono text-xs min-w-14 text-right" style={{ color: '#5F5E5A' }}>
                      {skill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}