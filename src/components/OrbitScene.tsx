import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  AmbientLight, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute,
  Group, LineBasicMaterial, LineLoop, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, Points, PointsMaterial, Scene, TorusKnotGeometry, WebGLRenderer,
} from 'three';

export default function OrbitScene() {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const spinning = useRef(false);
  const wakeScene = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    spinning.current = playing;
    wakeScene.current?.();
  }, [playing]);

  useEffect(() => {
    const container = viewport.current;
    const surface = canvas.current;
    if (!container || !surface) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas: surface, alpha: true, antialias: true });
    } catch {
      return;
    }

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new Scene();
    const camera = new PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.z = 8.4;
    const sculpture = new Group();
    scene.add(sculpture);
    const geometry = new TorusKnotGeometry(1.14, 0.33, 196, 24, 2, 3);
    sculpture.add(
      new Mesh(geometry, new MeshStandardMaterial({ color: '#8d75fc', metalness: 0.44, roughness: 0.29 })),
      new Mesh(geometry, new MeshBasicMaterial({ color: '#c3b4ff', wireframe: true, opacity: 0.18, transparent: true })),
    );
    sculpture.rotation.set(-0.18, 0.3, -0.29);

    const key = new DirectionalLight('#f9efff', 3.5);
    key.position.set(3, 5, 5);
    const rim = new DirectionalLight('#8275ff', 3.7);
    rim.position.set(-4, 1, -3);
    const fill = new DirectionalLight('#8ff8e1', 1.2);
    fill.position.set(-3, -3, 4);
    scene.add(key, rim, fill, new AmbientLight('#9586c5', 0.82));

    const orbits = new Group();
    const orbitMaterial = new LineBasicMaterial({ color: new Color('#a494fa'), transparent: true, opacity: 0.34 });
    for (const [radius, tilt, turn] of [[2.24, 1.04, 0.36], [2.46, -0.84, -0.32]]) {
      const positions: number[] = [];
      for (let step = 0; step < 128; step++) {
        const theta = step * 2 * Math.PI / 128;
        positions.push(radius * Math.cos(theta), radius * Math.sin(theta), 0);
      }
      const path = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(positions, 3));
      const orbit = new LineLoop(path, orbitMaterial);
      orbit.rotation.set(tilt, turn, 0.45);
      orbits.add(orbit);
    }
    scene.add(orbits);

    const stars: number[] = [];
    for (let i = 0; i < 130; i++) {
      const phi = i * Math.PI * (3 - Math.sqrt(5));
      const z = 1 - (2 * i + 1) / 130;
      const radius = 2.85 + 0.45 * Math.sin(31 * i);
      const xy = Math.sqrt(1 - z * z) * radius;
      stars.push(xy * Math.cos(phi), xy * Math.sin(phi), radius * z);
    }
    const starGeometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(stars, 3));
    scene.add(new Points(starGeometry, new PointsMaterial({ color: '#d0c4ff', size: 0.031, transparent: true, opacity: 0.64 })));

    let drag: { id: number; x: number; y: number } | undefined;
    let targetX = 0;
    let targetY = 0;
    let yaw = 0;
    let pitch = 0;
    let angle = 0;
    let visible = true;
    let contextLost = false;
    let frame = 0;
    let previous = 0;
    const paint = () => renderer.render(scene, camera);
    const wake = () => {
      if (!frame && visible && !contextLost) frame = requestAnimationFrame(tick);
    };
    const tick = (now: number) => {
      frame = 0;
      const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 1 / 60;
      previous = now;
      if (!visible || contextLost) return;
      if (spinning.current && !drag) angle += delta * 0.36;
      const blend = 1 - Math.exp(-delta * 12);
      yaw += (targetY - yaw) * blend;
      pitch += (targetX - pitch) * blend;
      sculpture.rotation.set(-0.18 + pitch, 0.3 + angle + yaw, -0.29);
      orbits.rotation.y = angle * 0.3 + yaw * 0.45;
      paint();
      if ((spinning.current && !drag) || Math.abs(targetY - yaw) + Math.abs(targetX - pitch) > 0.002) wake();
      else previous = 0;
    };
    wakeScene.current = wake;

    const start = (event: PointerEvent) => {
      if (drag || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      container.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      targetY += (event.clientX - drag.x) * 0.012;
      targetX = Math.max(-1.2, Math.min(1.2, targetX + (event.clientY - drag.y) * 0.009));
      drag.x = event.clientX;
      drag.y = event.clientY;
      wake();
    };
    const end = (event: PointerEvent) => {
      if (drag?.id === event.pointerId) {
        drag = undefined;
        wake();
      }
    };
    const rotate = (event: KeyboardEvent) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowLeft') targetY -= 0.27;
      if (event.key === 'ArrowRight') targetY += 0.27;
      if (event.key === 'ArrowUp') targetX = Math.max(-1.2, targetX - 0.2);
      if (event.key === 'ArrowDown') targetX = Math.min(1.2, targetX + 0.2);
      wake();
    };
    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight || contextLost) return;
      camera.aspect = clientWidth / clientHeight;
      camera.position.z = 8.7 * Math.max(1, 0.85 / camera.aspect);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(clientWidth, clientHeight, false);
      paint();
    };
    const loseContext = () => {
      contextLost = true;
      setReady(false);
    };
    const handlePreference = () => { if (motion.matches) setPlaying(false); };
    const observer = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      if (visible) wake();
    });
    observer.observe(container);
    intersection.observe(container);
    container.addEventListener('pointerdown', start);
    container.addEventListener('pointermove', move);
    container.addEventListener('lostpointercapture', end);
    container.addEventListener('keydown', rotate);
    motion.addEventListener('change', handlePreference);
    surface.addEventListener('webglcontextlost', loseContext);
    resize();
    wake();
    setReady(true);

    return () => {
      wakeScene.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      container.removeEventListener('pointerdown', start);
      container.removeEventListener('pointermove', move);
      container.removeEventListener('lostpointercapture', end);
      container.removeEventListener('keydown', rotate);
      motion.removeEventListener('change', handlePreference);
      surface.removeEventListener('webglcontextlost', loseContext);
      const geometries = new Set<BufferGeometry>();
      scene.traverse(object => {
        if (!(object instanceof Mesh || object instanceof LineLoop || object instanceof Points)) return;
        geometries.add(object.geometry);
        object.material.dispose();
      });
      geometries.forEach(item => item.dispose());
      renderer.dispose();
    };
  }, []);

  return <div className="orbit-ui">
    <div
      className="orbit-viewport"
      ref={viewport}
      tabIndex={ready ? 0 : undefined}
      role={ready ? 'region' : undefined}
      aria-label={ready ? 'Interactive 3D sculpture. Drag or use the arrow keys to rotate.' : undefined}
      data-ready={ready || undefined}
    >
      <canvas ref={canvas} aria-hidden="true" />
    </div>
    {ready && <div className="orbit-controls">
      <span>Drag to rotate</span>
      <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Pause 3D rotation' : 'Play 3D rotation'}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </div>}
  </div>;
}
