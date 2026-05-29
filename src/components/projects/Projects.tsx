import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="px-8 md:px-16 py-20" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between mb-10">
        <span className="font-mono text-xs tracking-widest" style={{ color: '#5F5E5A' }}>selected projects</span>
        <span className="font-mono text-xs" style={{ color: '#5F5E5A' }}>0{projects.length} featured</span>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  )
}