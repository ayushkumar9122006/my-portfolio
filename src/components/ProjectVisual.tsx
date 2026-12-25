import type { VisualKind } from '../types';

function Figure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="visual">
      {children}
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function Box({ x, y, w, label, hot }: { x: number; y: number; w: number; label: string; hot?: boolean }) {
  return (
    <g className={hot ? 'box hot' : 'box'}>
      <rect x={x} y={y} width={w} height="40" rx="6" />
      <text x={x + w / 2} y={y + 25}>{label}</text>
    </g>
  );
}

function QuizeeVisual() {
  return (
    <Figure label="Actual screenshots · local copy with demo data">
      <div className="browser" data-parallax="24">
        <div className="browser-bar"><i /><i /><i /><span>quizee-family.vercel.app</span></div>
        <img src="/images/quizee-exam.webp" alt="QuiZee exam screen with question palette and timers" width="1200" height="755" loading="lazy" decoding="async" />
      </div>
      <div className="phone" data-parallax="60">
        <img src="/images/quizee-phone.webp" alt="QuiZee exam screen on a phone" width="420" height="909" loading="lazy" decoding="async" />
      </div>
    </Figure>
  );
}

function OmniVisual() {
  const sources = ['VIDEO', 'PDF', 'IMAGE', 'SLIDES'];
  return (
    <Figure label="Illustrative diagram · planned architecture">
      <svg viewBox="0 0 560 380" role="img" aria-label="Planned flow: video, PDF, image and slide files feed hybrid retrieval, reranking and a cited answer">
        {sources.map((s, i) => (
          <g key={s}>
            <Box x={16} y={50 + i * 76} w={110} label={s} />
            <path className="flow" d={`M126 ${70 + i * 76} C 180 ${70 + i * 76}, 170 184, 224 184`} />
          </g>
        ))}
        <circle className="ring" cx="280" cy="184" r="56" />
        <circle className="ring spin" cx="280" cy="184" r="72" />
        <text className="big" x="280" y="180">UNIFIED</text>
        <text className="big" x="280" y="198">INDEX</text>
        <path className="flow" d="M352 184 H 418" />
        <Box x={418} y={96} w={126} label="DENSE + BM25" />
        <Box x={418} y={164} w={126} label="RERANK" />
        <Box x={418} y={232} w={126} label="CITED ANSWER" hot />
        <path className="flow" d="M481 136 V 164 M481 204 V 232" />
        <text x="481" y="296">p. 14 · slide 3 · 12:41</text>
      </svg>
    </Figure>
  );
}

function DeepfakeVisual() {
  return (
    <Figure label="Actual plot from the repository · GMM clusters">
      <div className="plot" data-parallax="24">
        <img src="/images/deepfake-gmm.webp" alt="Face features clustered by a Gaussian Mixture Model, projected on two principal components" width="900" height="644" loading="lazy" decoding="async" />
        <span className="scan" />
      </div>
      <ol className="steps">
        {['Faces', 'Pseudo-labels', 'M2TR + contrastive', 'Frame consistency'].map((s) => <li key={s}>{s}</li>)}
      </ol>
    </Figure>
  );
}

function GraphVisual() {
  const active = [
    { x: 120, y: 90, l: 'constraint' }, { x: 300, y: 60, l: 'city' }, { x: 440, y: 130, l: 'event' },
    { x: 170, y: 230, l: 'preference' }, { x: 390, y: 260, l: 'budget' },
  ];
  return (
    <Figure label="Illustrative diagram · token counts from the bundled demo">
      <svg viewBox="0 0 560 380" role="img" aria-label="A memory graph with active and invalidated nodes. The demo context shrinks from 130 to 44 estimated tokens.">
        <path className="flow" d="M280 165 L120 90 M280 165 L300 60 M280 165 L440 130 M280 165 L170 230 M280 165 L390 260 M300 60 L440 130" />
        <path className="dead" d="M280 165 L500 40 M280 165 L60 170" />
        <circle className="core" cx="280" cy="165" r="30" />
        <text x="280" y="169">user</text>
        {active.map((n, i) => (
          <g key={n.l}>
            <circle className="node" cx={n.x} cy={n.y} r="12" style={{ animationDelay: `${i * 0.5}s` }} />
            <text x={n.x} y={n.y + 30}>{n.l}</text>
          </g>
        ))}
        <g className="gone">
          <circle cx="500" cy="40" r="10" /><text x="500" y="68">invalidated</text>
          <circle cx="60" cy="170" r="10" /><text x="60" y="198">forgotten</text>
        </g>
        <text className="left" x="24" y="326">FULL HISTORY</text>
        <rect className="bar muted-bar" x="160" y="314" width="330" height="14" rx="3" />
        <text x="520" y="326">130</text>
        <text className="left" x="24" y="356">ACTIVE MEMORY</text>
        <rect className="bar" x="160" y="344" width="112" height="14" rx="3" />
        <text x="302" y="356">44</text>
      </svg>
    </Figure>
  );
}

function PdfVisual() {
  return (
    <Figure label="Illustrative diagram · retrieval pipeline">
      <svg viewBox="0 0 560 380" role="img" aria-label="A PDF is split into chunks, embedded, indexed in FAISS, and matching chunks go to a local Ollama model">
        {[0, 1, 2].map((i) => (
          <rect key={i} className="page" x={36 + i * 12} y={40 + i * 12} width="120" height="156" rx="6" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} className="textline" d={`M76 ${96 + i * 18} h${i % 2 ? 66 : 82}`} />
        ))}
        <path className="flow" d="M184 130 H 250" />
        {Array.from({ length: 36 }, (_, i) => (
          <rect key={i} className={[8, 15, 27].includes(i) ? 'cell hit' : 'cell'} x={258 + (i % 6) * 26} y={52 + Math.floor(i / 6) * 26} width="20" height="20" rx="3" />
        ))}
        <text x="335" y="232">FAISS · 384-d vectors</text>
        <path className="flow" d="M416 130 H 450 V 254" />
        <Box x={396} y={254} w={130} label="OLLAMA (local)" />
        <Box x={36} y={254} w={180} label="Your question" />
        <path className="flow" d="M216 274 H 396" />
        <Box x={180} y={320} w={200} label="Grounded answer" hot />
        <path className="flow" d="M461 294 V 340 H 380" />
      </svg>
    </Figure>
  );
}

const visuals: Record<VisualKind, () => React.JSX.Element> = {
  quizee: QuizeeVisual,
  omnimind: OmniVisual,
  deepfake: DeepfakeVisual,
  graph: GraphVisual,
  pdfgpt: PdfVisual,
};

export function ProjectVisual({ kind }: { kind: VisualKind }) {
  const Visual = visuals[kind];
  return <Visual />;
}
