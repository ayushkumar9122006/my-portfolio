import { Atom, BrainCircuit, Cloud, Code2, Database, Server } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { SectionHeading } from './SectionHeading';

const icons = { lang: Code2, front: Atom, back: Server, ai: BrainCircuit, data: Database, tools: Cloud } as const;
const marquee = ['Python', 'FastAPI', 'React', 'PostgreSQL', 'PyTorch', 'FAISS', 'RAG', 'Docker', 'Kafka', 'Redis'];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy}>
              {marquee.map((s) => (
                <span key={s}>{s}<i>✦</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="shell mt-24">
        <SectionHeading index="02" label="Skills" id="skills-title" title="TOOLS OF MY CRAFT" />
        <ul>
          {skillGroups.map((group) => {
            const Icon = icons[group.id as keyof typeof icons];
            return (
              <li key={group.id} data-reveal className="skill-row">
                <div className="flex items-start gap-4">
                  <Icon className="skill-icon" size={26} strokeWidth={1.4} aria-hidden="true" />
                  <div>
                    <h3 className="display text-2xl">{group.title}</h3>
                    <p className="text-sm text-muted">{group.note}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip">{skill}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
