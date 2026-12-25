import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from './gsap';

/** Decorative cues, set up after load so they never compete with first paint and input. */
function addScrollCues() {
  gsap.utils.toArray<HTMLElement>('[data-read]').forEach((el) => {
    gsap.fromTo(el.children, { color: '#6f6d80' }, { color: '#f1eff8', ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 38%', scrub: 0.4 } });
  });
  gsap.fromTo('.scroll-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });
  gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 65%', onToggle: (self) => el.classList.toggle('lit', self.isActive || self.progress === 1), end: 'max' });
  });
}

/** One place for scroll behaviour: [data-reveal], [data-words] and [data-parallax], plus reading, progress and timeline cues. */
export function useScrollReveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set('[data-reveal]', { opacity: 0, y: 36 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => {
          // After a jump the batch also holds everything skipped over. Show those at once,
          // so the items on screen never wait behind them in the stagger.
          const passed = els.filter((el) => el.getBoundingClientRect().bottom < 0);
          const visible = els.filter((el) => !passed.includes(el));
          if (passed.length) gsap.set(passed, { opacity: 1, y: 0, overwrite: true });
          if (visible.length) gsap.to(visible, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: { amount: Math.min(0.5, visible.length * 0.08) }, overwrite: true });
        },
      });
      gsap.utils.toArray<HTMLElement>('[data-words]').forEach((el) => {
        gsap.from(el.querySelectorAll('[data-word]'), {
          yPercent: 110,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    });
    mm.add(MOTION_OK, (context) => {
      const id = setTimeout(() => context.add(addScrollCues), 1200);
      return () => clearTimeout(id);
    });
    mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 30;
        gsap.fromTo(el, { y: amount }, { y: -amount, ease: 'none', scrollTrigger: { trigger: el, scrub: true, start: 'top bottom', end: 'bottom top' } });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => mm.revert();
  });
}
