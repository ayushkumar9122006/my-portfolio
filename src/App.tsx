import { startTransition, useCallback, useEffect, useState } from 'react';
import { BelowFold } from './components/BelowFold';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LoadingScreen, shouldShowLoader } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';

export default function App() {
  const [loading, setLoading] = useState(shouldShowLoader);
  const [rest, setRest] = useState(false);
  const done = useCallback(() => setLoading(false), []);

  useEffect(() => startTransition(() => setRest(true)), []);

  // A link such as /#contact must still land once its section exists.
  useEffect(() => {
    if (!rest || !location.hash || location.hash.includes('/')) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const land = () => target.scrollIntoView({ behavior: 'instant' });
    // Fonts and GitHub data can move the target; hold it until the visitor takes over.
    const observer = new ResizeObserver(land);
    observer.observe(document.body);
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const stop = () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, stop));
    };
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    const timer = setTimeout(stop, 3000);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [rest]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {loading && <LoadingScreen onDone={done} />}
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero ready={!loading} />
        {rest && <BelowFold />}
      </main>
      {rest && <Footer />}
      <CustomCursor />
    </>
  );
}
