import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../animations/gsap';
import { metrics, type Metric } from '../data/achievements';
import { SectionHeading } from './SectionHeading';

const format = (m: Metric, n: number) => `${m.prefix ?? ''}${n.toFixed(m.decimals)}${m.suffix ?? ''}`;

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
      </div>
    </section>
  );
}
