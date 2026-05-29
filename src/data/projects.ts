//projects.ts

export const projects = [
    {
        id: 'lexai',
        name: 'LexAI',
        tagline: 'Legal Document Analyzer',
        description: 'AI-powered full-stack app that lets users query legal documents in natural language with grounded responses and source citations via a complete RAG pipeline.',
        stack: ['React', 'FastAPI', 'ChromaDB', 'Llama 3.3 70B', 'RAG'],
        badge: 'AI · RAG',
        color: 'purple' as const,
        github: 'https://github.com/sehejkumar/lexai',
        live: null,
        featured: true,
        caseStudy: {
            problem: 'Legal documents are dense and hard to query — lawyers spend hours searching for relevant clauses.',
            architecture: 'FastAPI backend ingests PDFs, chunks them, generates sentence-transformer embeddings stored in ChromaDB. On query, semantic retrieval fetches top-k chunks, injected into a Llama 3.3 70B prompt via streaming API.',
            stackRationale: 'ChromaDB for local vector storage (no API cost), FastAPI for async streaming, Llama 3.3 70B via Groq for fast inference.',
            learned: 'Chunk size and overlap dramatically affect retrieval quality. Smaller chunks (256 tokens, 32 overlap) outperformed larger ones for legal text.',
        },
    },

    {
        id: 'snacktruth',
        name: 'SnackTruth',
        tagline: 'Food Data Visualizer',
        description: 'Full-stack web application to process and visualize structured nutritional data, with optimized SQL schemas and a clean React frontend.',
        stack: ['React', 'Tailwind', 'Python', 'SQL', 'REST APIs'],
        badge: 'Full-Stack',
        color: 'teal' as const,
        github: 'https://github.com/sehejkumar/snacktruth',
        live: null,
        featured: false,
        caseStudy: {
            problem: 'Nutritional data from APIs is messy and inconsistent — hard to normalize and visualize.',
            architecture: 'Python backend normalizes and stores data in PostgreSQL with optimized indexes. React frontend fetches via REST and renders charts.',
            stackRationale: 'SQL over NoSQL for structured nutritional data with relational queries. Tailwind for rapid UI iteration.',
            learned: 'Proper DB indexing on frequently-queried columns cut query time by 60% during testing.',
        },
    },
    
]