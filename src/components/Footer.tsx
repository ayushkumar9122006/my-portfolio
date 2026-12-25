import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../animations/gsap';
import { site } from '../data/site';

export function Footer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.footer-char', { yPercent: 100, ease: 'none', stagger: 0.04, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
      });
    },
    { scope: root },
  );
  return (
    <footer ref={root} className="overflow-hidden border-t border-line pt-10">
      <div className="shell flex flex-wrap justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>IIT Patna · Built with React, GSAP and Three.js</span>
        <a href="#home" className="link-line">Back to top ↑</a>
      </div>
      <p className="footer-name display" aria-hidden="true">
        {'AYUSH KUMAR'.split('').map((c, i) => <span key={i} className="footer-char">{c === ' ' ? '\u00a0' : c}</span>)}
      </p>
    </footer>
  );
}
