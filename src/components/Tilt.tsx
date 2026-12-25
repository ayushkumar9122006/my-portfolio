import { useRef, type PointerEvent, type ReactNode } from 'react';

/** Mouse-only 3D tilt with a light that follows the pointer. Values are CSS variables, so React never re-renders. */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };
  const reset = () => {
    ref.current?.style.setProperty('--rx', '0deg');
    ref.current?.style.setProperty('--ry', '0deg');
  };
  return (
    <span className="tilt" onPointerMove={move} onPointerLeave={reset}>
      <span ref={ref} className="tilt-inner">
        {children}
        <span className="tilt-light" aria-hidden="true" />
      </span>
    </span>
  );
}
