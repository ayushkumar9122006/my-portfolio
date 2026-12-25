import { lazy, Suspense, useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ErrorBoundary } from './ErrorBoundary';

const NeuralField = lazy(() => import('./NeuralField'));

function canRender3D() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.hardwareConcurrency ?? 8) < 4 || (nav.deviceMemory ?? 8) < 4) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** Static SVG used on phones, low-power devices, reduced motion and when WebGL is unavailable. */
function StaticNetwork() {
  const nodes = [
    [60, 120], [150, 60], [250, 100], [340, 50], [110, 220], [210, 190], [320, 170], [380, 260], [70, 320], [180, 300], [280, 290], [230, 380], [340, 360], [130, 390],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 6], [6, 7], [4, 5], [5, 6], [4, 8], [4, 9], [5, 9], [5, 10], [6, 10], [7, 10], [8, 9], [9, 10], [9, 11], [10, 11], [10, 12], [7, 12], [11, 12], [8, 13], [9, 13], [11, 13]];
  return (
    <svg viewBox="0 0 440 440" className="static-net" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 4 : 2.5} style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
  );
}

export function HeroVisual({ ready }: { ready: boolean }) {
  const desktop = useMediaQuery('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
  const [ref, inView] = useInView<HTMLDivElement>('100px');
  const [load3D, setLoad3D] = useState(false);

  useEffect(() => {
    if (!ready || !desktop || !canRender3D()) return;
    const start = () => setLoad3D(true);
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(start, { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, [ready, desktop]);

  return (
    <div ref={ref} className="hero-visual" aria-hidden="true">
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      {load3D && desktop ? (
        <ErrorBoundary fallback={<StaticNetwork />}>
          <Suspense fallback={null}>
            <div className="fade-in absolute inset-0">
              <NeuralField active={inView} />
            </div>
          </Suspense>
        </ErrorBoundary>
      ) : (
        <StaticNetwork />
      )}
    </div>
  );
}
