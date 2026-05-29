'use client'
import { useState } from 'react'
import { projects } from '@/data/projects'

type Project = typeof projects[0]

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  const isPurple = project.color === 'purple'
  const accent = isPurple ? '#7F77DD' : '#1D9E75'
  const badgeBg = isPurple ? '#26215C' : '#04342C'
  const badgeColor = isPurple ? '#AFA9EC' : '#5DCAA5'
  const badgeBorder = isPurple ? '#7F77DD44' : '#1D9E7544'

  return (
    <div
      className="rounded-xl p-5 transition-all duration-300 cursor-default"
      style={{
        background: '#141416',
        border: `0.5px solid ${project.featured ? accent + '55' : 'rgba(255,255,255,0.08)'}`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium">{project.name}</span>
        <span
          className="font-mono text-xs px-2 py-0.5 rounded"
          style={{ background: badgeBg, color: badgeColor, border: `0.5px solid ${badgeBorder}` }}
        >
          {project.badge}
        </span>
      </div>

      <p className="text-xs leading-relaxed mb-4" style={{ color: '#888780' }}>
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-xs px-2 py-0.5 rounded"
            style={{ background: '#1a1a1e', color: '#5F5E5A', border: '0.5px solid rgba(255,255,255,0.08)' }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer"
            className="text-xs transition-opacity hover:opacity-70"
            style={{ color: accent }}>
            github ↗
          </a>
        )}
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs flex items-center gap-1 transition-colors"
          style={{ color: expanded ? accent : '#5F5E5A', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {expanded ? '↑ close' : '↓ case study'}
        </button>
      </div>

      {/* Inline case study expansion */}
      {expanded && (
        <div
          className="mt-4 pt-4 space-y-3"
          style={{ borderTop: '0.5px solid rgba(255,255,255,0.08)' }}
        >
          {[
            { label: 'problem', text: project.caseStudy.problem },
            { label: 'architecture', text: project.caseStudy.architecture },
            { label: 'stack rationale', text: project.caseStudy.stackRationale },
            { label: 'what i learned', text: project.caseStudy.learned },
          ].map(({ label, text }) => (
            <div key={label}>
              <p className="font-mono text-xs mb-1" style={{ color: accent }}>{label}</p>
              <p className="text-xs leading-relaxed" style={{ color: '#888780' }}>{text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}