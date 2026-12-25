import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useMediaQuery } from '../hooks/useMediaQuery';

const BEFORE = 18;
const AFTER = 0.5;

/** Plays the two benchmark durations at true speed, so the difference is felt rather than read. */
export function LatencyRace() {
  const [ref, inView] = useInView<HTMLDivElement>('-20% 0px', true);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [run, setRun] = useState(0);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.max(0, (now - start) / 1000);
      [BEFORE, AFTER].forEach((total, i) => {
        const done = Math.min(elapsed, total);
        const bar = bars.current[i];
        const label = labels.current[i];
        if (bar) bar.style.transform = `scaleX(${done / total})`;
        if (label) label.textContent = `${done.toFixed(1)} s`;
      });
      if (elapsed < BEFORE) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, run]);

  return (
    <div ref={ref} className="race" data-reveal>
      <div className="flex items-center justify-between gap-3">
        <p className="meta !mb-0">Feel the difference</p>
        {!reduce && (
          <button type="button" className="race-replay" onClick={() => setRun((n) => n + 1)}>
            <RotateCcw size={13} aria-hidden="true" /> Replay
          </button>
        )}
      </div>
      <p className="sr-only">Before the optimisation the page took 18 seconds to load. After it, 0.5 seconds.</p>
      <div aria-hidden="true">
        {[
          { name: 'Before', total: BEFORE },
          { name: 'After', total: AFTER },
        ].map((lane, i) => (
          <div key={lane.name} className="race-lane">
            <span>{lane.name}</span>
            <span className="race-track">
              <span ref={(el) => { bars.current[i] = el; }} className={i ? 'race-bar fast' : 'race-bar'} />
            </span>
            <span ref={(el) => { labels.current[i] = el; }} className="tabular-nums">{lane.total.toFixed(1)} s</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">The two benchmark times, replayed at real speed.</p>
    </div>
  );
}
