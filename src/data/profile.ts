export const profile = {
  name: 'Ehsan Ul Haq',
  role: 'Software Engineer',
  focus: 'Backend, mobile and AI retrieval systems',
  location: 'Islamabad, Pakistan',
  timezone: 'PKT · UTC+5',
  availability: 'Open to full-stack roles, freelance projects and collaborations',
  email: 'ahsanrind01@gmail.com',
  phone: { display: '+92 345 700 9651', href: 'tel:+923457009651' },
  github: { display: 'github.com/ahsanrind01', href: 'https://github.com/ahsanrind01' },
  linkedin: {
    display: 'linkedin.com/in/ehsan-ul-haq-rind',
    href: 'https://www.linkedin.com/in/ehsan-ul-haq-rind',
  },
  siteUrl: 'https://portfolio-lake-two-12.vercel.app',
  sourceUrl: 'https://github.com/ahsanrind01/portfolio',
} as const;

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  place: string;
  summary: string;
  points: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    org: 'Codiora House (Pvt) Ltd',
    role: 'MERN Stack Developer Intern',
    period: 'Jul – Sep 2026',
    place: 'Remote',
    summary: 'Built Voyago, a travel platform, from first screen to deployment.',
    points: [
      'React UI and Express REST APIs for discovery, trip planning, bookings and reviews.',
      'MongoDB data models plus a preference-based recommendation feature.',
      'JWT auth with bcrypt; deployed on Vercel, Render and MongoDB Atlas.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vercel', 'Render'],
  },
];

export const education = {
  school: 'COMSATS University Islamabad',
  degree: 'BS Software Engineering',
  period: '2024 – 2028 (expected)',
  coursework: ['Data Structures & Algorithms', 'Design & Analysis of Algorithms', 'Software Construction', 'Object-Oriented Programming'],
};

export interface CapabilityGroup {
  title: string;
  summary: string;
  items: string[];
  evidence: { label: string; slug: string }[];
}

export const capabilities: CapabilityGroup[] = [
  {
    title: 'Backend & distributed systems',
    summary: 'Services that stay consistent when events arrive twice, late or out of order.',
    items: ['Node.js', 'TypeScript', 'Express', 'Apache Kafka', 'Event-driven design', 'REST & WebSockets', 'JWT auth', 'Docker Compose'],
    evidence: [
      { label: 'NexusTrade', slug: 'nexustrade' },
      { label: 'Planora', slug: 'planora' },
    ],
  },
  {
    title: 'Data & storage',
    summary: 'Choosing what is the source of truth, and what is only a fast copy of it.',
    items: ['PostgreSQL', 'Drizzle ORM', 'Redis', 'MongoDB & Mongoose', 'pgvector', 'SQLite (Drift)'],
    evidence: [
      { label: 'NexusTrade', slug: 'nexustrade' },
      { label: 'Cortex', slug: 'cortex' },
    ],
  },
  {
    title: 'AI & retrieval',
    summary: 'Grounded LLM features with citations, and an eval harness to check them.',
    items: ['Multi-agent pipelines', 'LLM evals', 'RAG pipelines', 'Hybrid search (vector + full-text)', 'Embeddings (ONNX, local)', 'Vercel AI SDK', 'Tool calling', 'Gemini / Groq APIs'],
    evidence: [
      { label: 'Prospera', slug: 'prospera' },
      { label: 'Cortex', slug: 'cortex' },
    ],
  },
  {
    title: 'Mobile & frontend',
    summary: 'Product clients that make the backend usable: real-time data, payments, offline.',
    items: ['React Native & Expo', 'React', 'Flutter & Dart', 'Zustand', 'TanStack Query', 'Riverpod', 'Stripe', 'Push notifications'],
    evidence: [
      { label: 'NexusTrade', slug: 'nexustrade' },
      { label: 'Planora', slug: 'planora' },
      { label: 'Homeledger', slug: 'homeledger' },
    ],
  },
];

export const tooling = ['Git & GitHub', 'Docker', 'Vitest', 'Flutter test', 'Postman', 'Vercel', 'Render', 'MongoDB Atlas'];
