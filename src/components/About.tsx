import { SectionHeading } from './SectionHeading';

const INTRO =
  'I’m Ayush Kumar, a B.Tech student at IIT Patna with a strong interest in artificial intelligence, software engineering, and building impactful digital products.';

const facts = [
  { k: 'Education', v: 'IIT Patna, B.Tech 2024–2028' },
  { k: 'Discipline', v: 'Mechanical Engineering' },
  { k: 'Focus', v: 'AI/ML, RAG, agents, backend and full-stack systems' },
  { k: 'Mindset', v: 'Measure the problem, then engineer the fix' },
  { k: 'Leadership', v: 'Head of Database Committee, AIR Cell' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <SectionHeading index="01" label="About" id="about-title" title="Curiosity drives me. Engineering defines me." />
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p data-read className="text-2xl leading-snug text-fg sm:text-3xl">
              {INTRO.split(' ').map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </p>
            <p data-reveal>
              My journey combines engineering fundamentals with hands-on software development. I enjoy transforming complex
              problems into practical, scalable solutions.
            </p>
            <p data-reveal>
              From building examination platforms to experimenting with multimodal AI and intelligent systems, I believe
              the best way to learn technology is to build with it.
            </p>
          </div>
          <div>
            <svg data-reveal viewBox="0 0 420 150" className="schematic" aria-hidden="true">
              {/* A gear feeding a small network: mechanical engineering into AI. */}
              <g className="gear" style={{ transformOrigin: '70px 75px' }}>
                <circle cx="70" cy="75" r="44" strokeDasharray="9 8.3" strokeWidth="12" />
                <circle cx="70" cy="75" r="34" />
                <circle cx="70" cy="75" r="9" />
              </g>
              <path className="flow" d="M122 75 H230" />
              <path d="M240 75 L305 30 M240 75 L305 75 M240 75 L305 120 M305 30 L385 52 M305 75 L385 52 M305 75 L385 98 M305 120 L385 98" />
              {[[240, 75], [305, 30], [305, 75], [305, 120], [385, 52], [385, 98]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="node" />
              ))}
              <text x="30" y="145">MECHANICAL</text>
              <text x="300" y="145">INTELLIGENT</text>
            </svg>
            <dl className="mt-8">
              {facts.map((f) => (
                <div key={f.k} data-reveal className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-4">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
