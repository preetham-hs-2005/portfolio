import { useEffect, useRef } from 'react';
import {
  AmbientLight, BoxGeometry, BufferGeometry, CylinderGeometry, DirectionalLight,
  Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, PerspectiveCamera,
  Scene, SphereGeometry, WebGLRenderer,
} from 'three';

function createCar() {
  const vehicle = new Group();
  const carbon = new MeshStandardMaterial({ color: 0x242828, roughness: 0.44, metalness: 0.58 });
  const paint = new MeshStandardMaterial({ color: 0xc7ef42, roughness: 0.29, metalness: 0.3 });
  const rubber = new MeshStandardMaterial({ color: 0x151716, roughness: 0.88 });
  const alloy = new MeshStandardMaterial({ color: 0x6e7772, roughness: 0.36, metalness: 0.8 });
  const black = new MeshStandardMaterial({ color: 0x080b09, roughness: 0.62 });

  function place(geometry: BufferGeometry, material: MeshStandardMaterial, x: number, y: number, z: number) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    vehicle.add(mesh);
    return mesh;
  }

  function box(w: number, h: number, l: number, x: number, y: number, z: number, material = carbon) {
    return place(new BoxGeometry(w, h, l), material, x, y, z);
  }

  // Longitudinal cross-sections form the car's tapered body and raised engine cover.
  const sections = [
    [-2.63, .13, .35, .44], [-2.19, .17, .34, .49], [-1.55, .25, .34, .62],
    [-.94, .39, .31, .78], [-.3, .51, .28, .9], [.37, .57, .26, 1.08],
    [.83, .55, .24, 1.27], [1.33, .49, .24, 1.1], [1.87, .29, .3, .79], [2.2, .17, .31, .68],
  ];
  const vertices: number[] = [];
  const faces: number[] = [];
  const sides = 14;
  sections.forEach(([z, width, lower, upper], row) => {
    for (let i = 0; i < sides; i++) {
      const radians = i * Math.PI * 2 / sides;
      vertices.push(Math.cos(radians) * width, (upper + lower) / 2 + Math.sin(radians) * (upper - lower) / 2, z);
      if (!row) continue;
      const a = (row - 1) * sides + i;
      const b = (row - 1) * sides + (i + 1) % sides;
      faces.push(a, b, a + sides, b, b + sides, a + sides);
    }
  });
  const body = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(vertices, 3));
  body.setIndex(faces);
  body.computeVertexNormals();
  place(body, paint, 0, 0, 0);
  box(1.74, .09, 3.08, 0, .19, -.03);
  box(2.38, .09, .58, 0, .23, -2.47);
  box(2.09, .07, .39, 0, .38, -2.43, paint);
  box(1.75, .15, .55, 0, 1.06, 1.99);
  box(1.83, .07, .26, 0, 1.17, 2.08, paint);
  box(.14, .64, .18, 0, .78, 1.95);
  for (const side of [-1, 1]) {
    box(.075, .34, .60, side * 1.15, .36, -2.45);
    box(.075, .44, .58, side * .89, .97, 1.98);
    const pod = place(new SphereGeometry(1, 22, 12), carbon, side * .53, .47, .06);
    pod.scale.set(.37, .26, 1.2);
    const intake = place(new SphereGeometry(1, 16, 10), black, side * .57, .51, -.8);
    intake.scale.set(.245, .16, .12);
    const stripe = box(.078, .025, 1.42, side * .68, .68, .22, paint);
    stripe.rotation.y = side * -.09;

    for (const z of [-1.65, 1.44]) {
      const x = side * (z < 0 ? 1.07 : 1.12);
      const width = z < 0 ? .37 : .46;
      const tire = place(new CylinderGeometry(.4, .4, width, 40), rubber, x, .42, z);
      tire.rotation.z = Math.PI / 2;
      const rim = place(new CylinderGeometry(.243, .243, .032, 30), alloy, x + side * width / 2, .42, z);
      rim.rotation.z = Math.PI / 2;
      const hub = place(new CylinderGeometry(.135, .135, .039, 24), carbon, x + side * (width / 2 + .018), .42, z);
      hub.rotation.z = Math.PI / 2;
      const arm = box(1.14, .057, .095, side * .56, .41, z);
      arm.rotation.z = side * .10;
      const brace = box(1.05, .05, .078, side * .55, .37, z + .18);
      brace.rotation.y = side * .21;
    }
  }

  const cockpit = place(new SphereGeometry(1, 24, 12), black, 0, .85, -.13);
  cockpit.scale.set(.26, .12, .43);
  const headrest = place(new SphereGeometry(1, 20, 12), carbon, 0, .95, .16);
  headrest.scale.set(.145, .14, .14);
  const scoop = place(new SphereGeometry(1, 20, 12), carbon, 0, 1.14, .5);
  scoop.scale.set(.23, .2, .36);
  return vehicle;
}

export default function RaceCar({ position, onReady }: { position: number; onReady: (ready: boolean) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const render = useRef<((view: number) => void) | null>(null);

  useEffect(() => {
    const element = canvas.current;
    const parent = element?.parentElement;
    if (!element || !parent) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    } catch {
      return;
    }
    const scene = new Scene();
    const camera = new PerspectiveCamera(37, 1, .1, 100);
    const car = createCar();
    scene.add(car);
    const key = new DirectionalLight(0xffffff, 3);
    key.position.set(1, 7, -5);
    const rim = new DirectionalLight(0xeaffad, 2.1);
    rim.position.set(-4, 3, 5);
    const fill = new DirectionalLight(0xe0f1ff, 1.15);
    fill.position.set(5, 2, 4);
    scene.add(key, rim, fill, new AmbientLight(0xe6f4f7, 1.25));
    let current = 0;
    let lost = false;
    const draw = (view: number) => {
      current = view;
      if (lost) return;
      const bearing = 2.65 + (view / 100) * 3.2;
      const radius = 7.6 * Math.max(1, 1.28 / camera.aspect);
      camera.position.set(Math.cos(bearing) * radius, 5.8, Math.sin(bearing) * radius);
      camera.lookAt(0, .4, 0);
      renderer.render(scene, camera);
    };
    render.current = draw;

    const resize = () => {
      if (!parent.clientWidth || !parent.clientHeight || lost) return;
      camera.aspect = parent.clientWidth / parent.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(parent.clientWidth, parent.clientHeight, false);
      draw(current);
    };
    const lose = () => { lost = true; onReady(false); };
    element.addEventListener('webglcontextlost', lose);
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    resize();
    onReady(true);
    return () => {
      render.current = null;
      observer.disconnect();
      element.removeEventListener('webglcontextlost', lose);
      const materials = new Set<MeshStandardMaterial>();
      car.traverse(object => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        materials.add(object.material);
      });
      materials.forEach(material => material.dispose());
      renderer.dispose();
    };
  }, [onReady]);

  useEffect(() => { render.current?.(position); }, [position]);
  return <canvas ref={canvas} className="car-canvas" aria-hidden="true" />;
}
