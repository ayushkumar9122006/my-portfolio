import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  { id: 'lang', title: 'Programming', note: 'The working languages', skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL'] },
  { id: 'front', title: 'Frontend', note: 'Interfaces people use', skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'] },
  { id: 'back', title: 'Backend', note: 'Services behind them', skills: ['FastAPI', 'REST APIs', 'WebSockets', 'Redis', 'Celery', 'Apache Kafka'] },
  {
    id: 'ai',
    title: 'AI / ML',
    note: 'Models, retrieval and data',
    skills: ['Machine Learning', 'NLP', 'RAG', 'PyTorch', 'Sentence Transformers', 'FAISS', 'Ollama', 'Pandas', 'NumPy', 'scikit-learn'],
  },
  { id: 'data', title: 'Database', note: 'Where state lives', skills: ['PostgreSQL', 'SQL', 'Neon', 'Supabase'] },
  { id: 'tools', title: 'Tools & Cloud', note: 'Shipping and operating', skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'Vercel', 'Render', 'Cloudinary'] },
];
