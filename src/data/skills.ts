//skills.ts

export const skillCategories = [
    {
        id: 'languages',
        label: 'Languages',
        icon: 'terminal',
        color: 'purple' as const,
        skills: [
            { name: 'Python', level: 80, label: 'proficient' },
            { name: 'JavaScript / TS', level: 40, label: 'working' },
            { name: 'Java', level: 70, label: 'proficient' },
            { name: 'C#', level: 50, label: 'working' },
            { name: 'C++', level: 60, label: 'working' },
            { name: 'SQL', level: 70, label: 'working' },
        ]
    },
    {
    id: 'ai',
    label: 'AI / ML',
    icon: 'brain',
    color: 'teal' as const,
    skills: [
      { name: 'RAG Pipelines', level: 70, label: 'working' },
      { name: 'LLM APIs', level: 70, label: 'working' },
      { name: 'Vector DBs', level: 65, label: 'working' },
      { name: 'Embeddings', level: 60, label: 'working' },
    ],
  },

  {
    id: 'backend',
    label: 'Backend / Infra',
    icon: 'server',
    color: 'purple' as const,
    skills: [
      { name: 'FastAPI / Flask', level: 70, label: 'working' },
      { name: '.NET / C#', level: 50, label: 'working' },
      { name: 'PostgreSQL', level: 70, label: 'working' },
      { name: 'Docker / AWS', level: 50, label: 'working' },
      { name: 'REST APIs', level: 70, label: 'strong' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'layout',
    color: 'teal' as const,
    skills: [
      { name: 'React', level: 70, label: 'working' },
      { name: 'Tailwind CSS', level: 60, label: 'working' },
      { name: 'Next.js', level: 50, label: 'working' },
    ],
  },
]