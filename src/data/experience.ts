//experience.ts

//This file will contain all the information related to my experiences
export const experiences = [
    {
        id: 'bofa',
        role: 'Software Engineer Intern',
        company: 'Bank of America',
        location: 'Plano, Texas',
        period: 'Jun 2025 - Aug 2025',
        color: 'purple' as const,
        stack: ['C#', '.NET', 'Python'],
        bullets:[
            'Re-architected 5+ legacy applications into scalable C#/.NET services, reducing runtime by 40%',
            'Built a Python-based 3D mapping and chatbot tool from scratch for internal workflows',
            'Debugged production issues across interconnected systems, improving operational stability',
            'Collaborated through code reviews, testing, and iterative development',
        ]
    },

    {
        id: 'arctex',
        role: 'Software Engineer Intern',
        company: 'Arctex',
        location: 'Remote',
        period: 'Sep 2024 - May 2025',
        color: 'teal' as const,
        stack: ['AI', 'Backend', 'Python'],
        bullets:[
            'Developed features and backend workflows for an AI-powered application',
            'Improved data processing efficiency across shared collaborative codebases',
            'Balanced rapid iteration with maintainable software design',
        ]
    },
]