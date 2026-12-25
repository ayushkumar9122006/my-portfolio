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
  const edges: [number, number][] = [];
  points.forEach((a, i) => {
    points
      .map((b, j) => ({ b, j, d: a.distanceTo(b) }))
      .filter((n) => n.j > i && n.d < 1.35)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3)
      .forEach((n) => edges.push([i, n.j]));
  });
  return { points, edges };
}

/** Soft round sprite; without it WebGL points render as squares. */
function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

const ASSEMBLE_SECONDS = 2.6;

function Network() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const age = useRef(0);
  const { points, edges } = useMemo(buildNetwork, []);

  const scene = useMemo(() => {
    const rand = seeded(2028);
    const scatter = points.map(() => new THREE.Vector3((rand() - 0.5) * 16, (rand() - 0.5) * 11, (rand() - 0.5) * 9));
    const violet = new THREE.Color('#9b7bff');
    const cyan = new THREE.Color('#35e0ff');
    const base = points.map((p) => violet.clone().lerp(cyan, (p.x + 3.6) / 7.2));
    const buffer = (count: number) => new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const nodes = new THREE.BufferGeometry().setAttribute('position', buffer(points.length)).setAttribute('color', buffer(points.length));
    const lines = new THREE.BufferGeometry().setAttribute('position', buffer(edges.length * 2)).setAttribute('color', buffer(edges.length * 2));
    const pulses = new THREE.BufferGeometry().setAttribute('position', buffer(PULSES));
    return { scatter, base, nodes, lines, pulses, glow: glowTexture(), live: points.map((p) => p.clone()), heat: points.map(() => 0) };
  }, [points, edges]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      [scene.nodes, scene.lines, scene.pulses, scene.glow].forEach((r) => r.dispose());
    };
  }, [scene]);

  const cursor = useMemo(() => new THREE.Vector3(), []);
  const probe = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock, camera, size }, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const ease = Math.min(1, dt * 2.5);
    age.current += dt;

    g.rotation.y += (t * 0.05 + pointer.current.x * 0.7 - g.rotation.y) * ease;
    g.rotation.x += (pointer.current.y * 0.4 - g.rotation.x) * ease;
    // Scrolling flies the camera into the network.
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    camera.position.z += (7.2 - scroll * 4.6 - camera.position.z) * Math.min(1, dt * 6);
    g.updateMatrixWorld();

    // The canvas sits right of centre, so shift the pointer into its own space.
    const aspect = size.width / size.height;
    cursor.set((pointer.current.x - 0.25) * 6.2 * aspect * 1.5, -pointer.current.y * 6.6, 0);

    const pos = scene.nodes.getAttribute('position') as THREE.BufferAttribute;
    const col = scene.nodes.getAttribute('color') as THREE.BufferAttribute;
    points.forEach((home, i) => {
      // Nodes arrive one after another out of the noise.
      const k = THREE.MathUtils.clamp((age.current - (i / NODES) * 0.9) / (ASSEMBLE_SECONDS - 0.9), 0, 1);
      const p = scene.live[i].lerpVectors(scene.scatter[i], home, 1 - (1 - k) ** 4);
      p.y += Math.sin(t * 0.8 + i) * 0.035;
      probe.copy(p).applyMatrix4(g.matrixWorld).setZ(0);
      const near = Math.max(0, 1 - probe.distanceTo(cursor) / 1.7);
      scene.heat[i] += (near - scene.heat[i]) * Math.min(1, dt * 7);
      const glow = 0.7 + scene.heat[i] * 1.6;
      const c = scene.base[i];
      pos.setXYZ(i, p.x, p.y, p.z);
      col.setXYZ(i, c.r * glow, c.g * glow, c.b * glow);
    });
    pos.needsUpdate = col.needsUpdate = true;

    const linePos = scene.lines.getAttribute('position') as THREE.BufferAttribute;
    const lineCol = scene.lines.getAttribute('color') as THREE.BufferAttribute;
    const wired = THREE.MathUtils.smoothstep(age.current, ASSEMBLE_SECONDS * 0.45, ASSEMBLE_SECONDS * 1.1);
    edges.forEach((pair, e) => {
      pair.forEach((node, end) => {
        const p = scene.live[node];
        const c = scene.base[node];
        const glow = wired * (0.2 + scene.heat[node] * 0.9);
        linePos.setXYZ(e * 2 + end, p.x, p.y, p.z);
        lineCol.setXYZ(e * 2 + end, c.r * glow, c.g * glow, c.b * glow);
      });
    });
    linePos.needsUpdate = lineCol.needsUpdate = true;

    const pulse = scene.pulses.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < PULSES; i++) {
      const run = t * 0.55 + i * 0.37;
      const [a, b] = edges[(i * 37 + Math.floor(run) * 11) % edges.length];
      probe.lerpVectors(scene.live[a], scene.live[b], run % 1);
      pulse.setXYZ(i, probe.x, probe.y, wired > 0.9 ? probe.z : 99);
    }
    pulse.needsUpdate = true;
  });

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  return (
    <group ref={group}>
      <lineSegments geometry={scene.lines} frustumCulled={false}>
        <lineBasicMaterial vertexColors {...additive} />
      </lineSegments>
      <points geometry={scene.nodes} frustumCulled={false}>
        <pointsMaterial size={0.17} map={scene.glow} vertexColors sizeAttenuation {...additive} />
      </points>
      <points geometry={scene.pulses} frustumCulled={false}>
        <pointsMaterial size={0.22} map={scene.glow} color="#c9f6ff" {...additive} />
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
