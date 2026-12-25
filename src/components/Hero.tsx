import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../animations/gsap';
import { site } from '../data/site';
import { HeroVisual } from './HeroVisual';
import { Magnetic } from './Magnetic';

const LINES = [
  { words: ['BUILDING'], tinted: false },
  { words: ['INTELLIGENCE.'], tinted: false },
  { words: ['ENGINEERING'], tinted: true },
  { words: ['IMPACT.'], tinted: false },
];

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!ready) {
          gsap.set('.hero-char', { yPercent: 115 });
          gsap.set('.hero-fade', { opacity: 0, y: 20 });
          gsap.set('.hero-actions', { opacity: 1 });
          return;
        }
        gsap.fromTo('.hero-char', { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.018 });
        gsap.fromTo('.hero-actions', { y: 20 }, { y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' });
        gsap.fromTo('.hero-fade:not(.hero-actions)', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, stagger: 0.09, ease: 'power3.out' });
        if (matchMedia('(min-width: 900px)').matches) gsap.to('.hero-visual', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero-copy', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'center center', end: 'bottom top', scrub: true } });
      });
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="home" aria-labelledby="hero-title" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-light" aria-hidden="true" />
      <HeroVisual ready={ready} />
      <div className="shell hero-copy relative z-10 flex flex-1 flex-col justify-center pt-28 pb-24">
        <p className="hero-fade eyebrow">
          <span className="status-dot" />
          B.Tech student · Open to opportunities
        </p>
        <p className="hero-fade display mt-7 text-xl tracking-[0.34em] text-cyan sm:text-2xl">AYUSH KUMAR</p>
        <h1 id="hero-title" className="display hero-title mt-3">
          <span className="sr-only">Building intelligence. Engineering impact.</span>
          <span aria-hidden="true">
            {LINES.map((line) => (
              <span key={line.words[0]} className="line-mask">
                {line.words[0].split('').map((c, i) => (
                  <span key={i} className="hero-char"
                    // Violet-to-cyan sweep across the tinted line.
                    style={line.tinted ? ({ '--tint': `color-mix(in oklab, #35e0ff ${i * 10}%, #9b7bff)` } as React.CSSProperties) : undefined}
                  >
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>
        <div className="hero-about mt-8 grid max-w-2xl gap-3">
          <p className="hero-fade font-mono text-xs uppercase tracking-[0.18em] text-fg sm:text-sm">{site.role}</p>
          <p className="hero-fade max-w-lg text-base text-muted sm:text-lg">{site.description}</p>
        </div>
        <div className="hero-fade hero-actions mt-9 flex flex-wrap gap-3">
          <Magnetic>
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowDown size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href={site.resume.href} download={site.resume.fileName} className="btn btn-ghost">
              Download Resume <Download size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn btn-ghost">
              Let’s Connect <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </div>
      </div>
      <div className="shell pointer-events-none absolute inset-x-0 bottom-6 z-10 flex items-end justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
        <span className="hero-fade hidden sm:block">IIT Patna · 2024–2028</span>
        <a href="#about" className="hero-fade pointer-events-auto ml-auto flex items-center gap-3 sm:ml-0" aria-label="Scroll to About">
          Scroll <span className="scroll-cue" />
        </a>
      </div>
    </section>
  );
}
