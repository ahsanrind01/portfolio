/**
 * Résumé content — the single source for the /resume page, the PDF printed
 * from it, and the Word download. Keep it free of imports so Node can read it
 * directly when regenerating the DOCX.
 *
 * ATS rules this content follows:
 * - Standard section names (Education, Experience, Projects, Technical Skills).
 * - Exact keyword spellings recruiters search for (Node.js, PostgreSQL, React Native…),
 *   with acronyms spelled out once (RAG).
 * - Every bullet starts with a verb and names what was built; every number can be
 *   checked in the linked repository. Nothing here is estimated or invented.
 * - Fits one US Letter page; check with the print preview after any edit.
 */

export interface ResumeEntry {
  title: string;
  org: string;
  dates: string;
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  tech: string[];
  link: { display: string; href: string };
  bullets: string[];
}

export const resume = {
  headline: 'Software Engineer | Full-Stack, Backend and AI Systems',
  education: [
    {
      title: 'Bachelor of Science in Software Engineering',
      org: 'COMSATS University Islamabad',
      dates: '2024 – 2028 (Expected)',
      bullets: ['Coursework: Data Structures and Algorithms, Analysis of Algorithms, Object-Oriented Programming'],
    },
  ] satisfies ResumeEntry[],
  experience: [
    {
      title: 'MERN Stack Developer Intern',
      org: 'Codiora House (Pvt) Ltd, Remote',
      dates: 'Jul 2026 – Sep 2026',
      bullets: [
        'Built Voyago, a MERN travel platform, from first screen to deployment: React UI and Express REST APIs for destination discovery, trip planning, bookings and reviews.',
        'Designed MongoDB data models and a preference-based recommendation feature; implemented JWT authentication with bcrypt; deployed on Vercel, Render and MongoDB Atlas.',
      ],
    },
  ] satisfies ResumeEntry[],
  projects: [
    {
      name: 'Prospera',
      tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Gemini API', 'Playwright'],
      link: { display: 'github.com/ahsanrind01/Prospera', href: 'https://github.com/ahsanrind01/Prospera' },
      bullets: [
        'Built a multi-agent AI system of 14 LLM agent modules that finds local businesses, audits their websites, scores each lead and drafts outreach.',
        'Added a blind arbiter that re-scores leads on a 7-dimension rubric, human approval before any message is sent, prompt-injection and SSRF defences, and 50+ evaluation scripts.',
      ],
    },
    {
      name: 'Cortex',
      tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'pgvector', 'React'],
      link: { display: 'github.com/ahsanrind01/cortex', href: 'https://github.com/ahsanrind01/cortex' },
      bullets: [
        'Built a retrieval-augmented generation (RAG) chatbot over PDFs, web pages and GitHub repos whose answers cite the exact source file and line range.',
        'Implemented hybrid search (pgvector HNSW and PostgreSQL full-text, fused with Reciprocal Rank Fusion) on local ONNX embeddings; added 38 Vitest tests and a Recall@5 eval harness.',
      ],
    },
    {
      name: 'NexusTrade',
      tech: ['Node.js', 'Apache Kafka', 'Redis', 'PostgreSQL', 'React Native'],
      link: { display: 'github.com/ahsanrind01/NexusTrade', href: 'https://github.com/ahsanrind01/NexusTrade' },
      bullets: [
        'Designed a cryptocurrency exchange as 9 Node.js microservices communicating through Apache Kafka, with a JWT API gateway and a React Native trading app.',
        'Built a Redis sorted-set matching engine with price-time priority and partial fills, plus idempotent settlement recorded in an append-only PostgreSQL ledger.',
      ],
    },
    {
      name: 'Planora',
      tech: ['React Native', 'Express.js', 'MongoDB', 'Stripe', 'Socket.IO'],
      link: { display: 'github.com/ahsanrind01/Planora', href: 'https://github.com/ahsanrind01/Planora' },
      bullets: [
        'Built a two-sided booking marketplace: one React Native app with role-based navigation for customers and business owners, backed by an Express and MongoDB API.',
        'Validated bookings against opening hours and slot overlaps; integrated Stripe payments and refunds, Socket.IO chat, and email and push notifications.',
      ],
    },
    {
      name: 'Homeledger',
      tech: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
      link: { display: 'github.com/ahsanrind01/Homeledger', href: 'https://github.com/ahsanrind01/Homeledger' },
      bullets: [
        'Built an offline-first Android app for homeschooling records with no accounts or servers: on-device PDF export, document scanning, backup and restore; 260+ automated tests.',
      ],
    },
  ] satisfies ResumeProject[],
  skills: [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Dart', 'SQL', 'HTML', 'CSS'] },
    { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Event-Driven Architecture', 'Kafka', 'WebSockets'] },
    { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'pgvector', 'SQLite', 'Drizzle ORM', 'Mongoose'] },
    { label: 'AI / LLM', items: ['RAG', 'Multi-Agent Systems', 'LLM Evaluation', 'Hybrid Search', 'Embeddings', 'Gemini API', 'Vercel AI SDK'] },
    { label: 'Frontend & Mobile', items: ['React', 'React Native', 'Expo', 'Flutter', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Riverpod'] },
    { label: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vitest', 'Playwright', 'Postman', 'Stripe', 'Vercel', 'Render', 'MongoDB Atlas'] },
  ],
  files: {
    pdf: '/Ehsan-Ul-Haq-Resume.pdf',
    docx: '/Ehsan-Ul-Haq-Resume.docx',
  },
};
