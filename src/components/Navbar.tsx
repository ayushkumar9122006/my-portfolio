import { useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { navItems, site } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = navItems.map((n) => n.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const wide = matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <LazyMotion features={domAnimation}>
      <span className="scroll-progress" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1320px] items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
            scrolled || open ? 'border-line bg-ink/85 backdrop-blur-md' : 'border-transparent'
          }`}
        >
          <a href="#home" className="monogram" aria-label={`${site.name}, back to top`} onClick={() => setOpen(false)}>
            A<span>K</span>
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={site.github.url} target="_blank" rel="noreferrer" className="link-line hidden font-mono text-xs uppercase tracking-widest lg:inline">
            GitHub ↗
          </a>
          <button
            type="button"
            className="menu-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span data-open={open} />
            <span data-open={open} />
          </button>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-ink px-7 pt-28 pb-10 lg:hidden"
            initial={reduce ? false : { clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navItems.map((item, i) => (
                <m.li key={item.id} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className="display flex items-baseline gap-4 border-b border-line py-3 text-4xl aria-[current]:text-cyan"
                  >
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {item.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="mt-8 flex gap-6 font-mono text-xs uppercase tracking-widest">
              <a href={site.github.url} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
