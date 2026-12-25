import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const NODES = 130;
const PULSES = 26;

function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function buildNetwork() {
  const rand = seeded(8190);
  const points = Array.from({ length: NODES }, () => {
    // A flattened shell reads as a single structure rather than random noise.
    const u = rand() * 2 - 1;
    const theta = rand() * Math.PI * 2;
    const r = 2.1 + rand() * 0.9;
    const s = Math.sqrt(1 - u * u);
    return new THREE.Vector3(r * s * Math.cos(theta) * 1.25, r * u * 0.85, r * s * Math.sin(theta));
  });
  const edges: [THREE.Vector3, THREE.Vector3][] = [];
  points.forEach((a, i) => {
    points
      .map((b, j) => ({ b, j, d: a.distanceTo(b) }))
      .filter((n) => n.j > i && n.d < 1.35)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3)
      .forEach((n) => edges.push([a, n.b]));
  });
  return { points, edges };
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { points, edges } = useMemo(buildNetwork, []);

  const [nodeGeo, edgeGeo, pulseGeo] = useMemo(() => {
    const nodes = new THREE.BufferGeometry().setFromPoints(points);
    const violet = new THREE.Color('#9b7bff');
    const cyan = new THREE.Color('#35e0ff');
    const colors = points.flatMap((p) => violet.clone().lerp(cyan, (p.x + 3.6) / 7.2).toArray());
    nodes.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const lines = new THREE.BufferGeometry().setFromPoints(edges.flat());
    const moving = new THREE.BufferGeometry();
    moving.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PULSES * 3), 3));
    return [nodes, lines, moving];
  }, [points, edges]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      nodeGeo.dispose();
      edgeGeo.dispose();
      pulseGeo.dispose();
    };
  }, [nodeGeo, edgeGeo, pulseGeo]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const g = group.current;
    if (g) {
      const ease = Math.min(1, delta * 2.5);
      g.rotation.y += (t * 0.05 + pointer.current.x * 0.7 - g.rotation.y) * ease;
      g.rotation.x += (pointer.current.y * 0.4 - g.rotation.x) * ease;
    }
    const attr = pulses.current?.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
    if (!attr) return;
    for (let i = 0; i < PULSES; i++) {
      const run = t * 0.55 + i * 0.37;
      const [a, b] = edges[(i * 37 + Math.floor(run) * 11) % edges.length];
      const k = run % 1;
      attr.setXYZ(i, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k);
    }
    attr.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color="#6d5cf0" transparent opacity={0.2} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <points geometry={nodeGeo}>
        <pointsMaterial size={0.055} vertexColors transparent opacity={0.95} sizeAttenuation />
      </points>
      <points ref={pulses} geometry={pulseGeo} frustumCulled={false}>
        <pointsMaterial size={0.09} color="#c9f6ff" transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
    </group>
  );
}

export default function NeuralField({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7.2], fov: 46 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      style={{ pointerEvents: 'none' }}
    >
      <Network />
    </Canvas>
  );
}
