import { useEffect, useState } from 'react';

/** Short, once per session, and never shown with reduced motion. */
export function shouldShowLoader() {
  try {
    return !sessionStorage.getItem('seen') && !matchMedia('(prefers-reduced-motion: reduce)').matches && !location.hash;
  } catch {
    return false;
  }
}

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const leave = setTimeout(() => setLeaving(true), 1100);
    const done = setTimeout(() => {
      sessionStorage.setItem('seen', '1');
      onDone();
    }, 1650);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, [onDone]);
  return (
    <div className={`loader ${leaving ? 'loader-out' : ''}`} aria-hidden="true">
      <div className="text-center">
        <p className="display flex justify-center overflow-hidden text-[clamp(2rem,8vw,4.5rem)]">
          {'AYUSH KUMAR'.split('').map((c, i) => (
            <span key={i} className="loader-char" style={{ animationDelay: `${i * 35}ms` }}>
              {c === ' ' ? '\u00a0' : c}
            </span>
          ))}
        </p>
        <div className="mx-auto mt-6 h-px w-48 overflow-hidden bg-line">
          <span className="loader-bar" />
        </div>
      </div>
    </div>
  );
}
