import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../animations/gsap';
import { timeline } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo('.timeline-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 65%', end: 'bottom 65%', scrub: true } });
      });
    },
    { scope: list },
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <SectionHeading index="04" label="Experience" id="experience-title" title="THE JOURNEY SO FAR" />
        <ol ref={list} className="timeline">
          <span className="timeline-track" aria-hidden="true"><span className="timeline-progress" /></span>
          {timeline.map((item) => (
            <li key={item.id} data-reveal className="timeline-item">
              <div className="timeline-meta">
                <span>{item.kind}</span>
                {item.period && <span>{item.period}</span>}
              </div>
              <div className="timeline-body">
                <h3 className="display text-2xl sm:text-4xl">{item.organisation}</h3>
                {item.role && <p className="mt-2 text-cyan">{item.role}</p>}
                {item.details.length ? (
                  <ul className="dash-list mt-3 text-muted">
                    {item.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                ) : (
                  <p className="placeholder">Role and responsibilities to be added.</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
