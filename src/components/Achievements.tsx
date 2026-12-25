import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../animations/gsap';
import { credentials, metrics, type Metric } from '../data/achievements';
import { SectionHeading } from './SectionHeading';

const format = (m: Metric, n: number) => `${m.prefix ?? ''}${n.toLocaleString('en-US', { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals, useGrouping: n >= 5000 || m.value >= 5000 })}${m.suffix ?? ''}`;

export function Achievements() {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-metric]').forEach((el) => {
          const metric = metrics.find((m) => m.id === el.dataset.metric)!;
          const state = { n: metric.from };
          el.textContent = format(metric, state.n);
          gsap.to(state, {
            n: metric.value,
            duration: 1.8,
            ease: 'power3.out',
            onUpdate: () => (el.textContent = format(metric, state.n)),
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          });
        });
        return () => metrics.forEach((m) => {
          const el = root.current?.querySelector(`[data-metric="${m.id}"]`);
          if (el) el.textContent = format(m, m.value);
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section">
      <div className="shell">
        <SectionHeading index="05" label="Achievements" id="achievements-title" title="Measured, not claimed." intro="Highlights that can be traced to real work." />
        <ul ref={root} className="metrics">
          {metrics.map((m) => (
            <li key={m.id} data-reveal>
              <p className="display metric-value">
                <span className="sr-only">{format(m, m.value)}</span>
                <span aria-hidden="true" data-metric={m.id}>{format(m, m.value)}</span>
              </p>
              <h3 className="mt-3 font-semibold">{m.label}</h3>
              <p className="mt-1 text-sm text-muted">{m.detail}</p>
            </li>
          ))}
        </ul>
        <h3 data-reveal className="display mt-20 mb-6 text-3xl sm:text-4xl">Programs, contests and profiles</h3>
        <ul>
          {credentials.map((c) => (
            <li key={c.title} data-reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line py-4">
              <div className="min-w-0">
                <h4 className="font-semibold">{c.title}</h4>
                <p className="text-sm text-muted">{c.issuer}</p>
              </div>
              <div className="flex items-baseline gap-5 text-sm">
                {c.date && <span className="font-mono text-xs text-muted">{c.date}</span>}
                {c.href && (
                  <a href={c.href} target="_blank" rel="noreferrer" className="link-line inline-flex items-center gap-1 text-cyan" aria-label={`${c.title}: ${c.linkLabel?.toLowerCase()} (opens in a new tab)`}>
                    {c.linkLabel} <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
