import { useEffect, useRef } from 'react';
import {
  AmbientLight, BoxGeometry, BufferGeometry, CanvasTexture, CatmullRomCurve3, CylinderGeometry, DirectionalLight,
  Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

function createCar() {
  const vehicle = new Group();
  const carbon = new MeshStandardMaterial({ color: 0x242828, roughness: 0.44, metalness: 0.58 });
  const paint = new MeshStandardMaterial({ color: 0xb9e933, roughness: 0.32, metalness: 0.45 });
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
  box(2.09, .06, .34, 0, .35, -2.54, paint).rotation.x = -.15;
  box(1.98, .045, .24, 0, .42, -2.39).rotation.x = -.18;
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
      for (let spoke = 0; spoke < 9; spoke++) {
        const angle = spoke * Math.PI * 2 / 9;
        const detail = box(.023, .117, .023, x + side * (width / 2 + .023), .42 + .18 * Math.cos(angle), z + .18 * Math.sin(angle));
        detail.rotation.x = angle;
      }
      const brace = box(1.05, .05, .078, side * .55, .37, z + .18);
      brace.rotation.y = side * .21;
    }
  }

  const cockpit = place(new SphereGeometry(1, 24, 12), black, 0, .85, -.13);
  cockpit.scale.set(.26, .12, .43);
  const halo = new CatmullRomCurve3([
    new Vector3(-.24, .88, .17), new Vector3(-.23, 1.04, -.07), new Vector3(-.15, 1.07, -.38),
    new Vector3(0, 1.07, -.47), new Vector3(.15, 1.07, -.38), new Vector3(.23, 1.04, -.07), new Vector3(.24, .88, .17),
  ]);
  place(new TubeGeometry(halo, 25, .035, 8, false), carbon, 0, 0, 0);
  box(.047, .19, .041, 0, .98, -.465);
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
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = shadowCanvas.height = 128;
    const shadowContext = shadowCanvas.getContext('2d');
    if (shadowContext) {
      const fade = shadowContext.createRadialGradient(64, 64, 12, 64, 64, 63);
      fade.addColorStop(0, '#000d');
      fade.addColorStop(.52, '#0008');
      fade.addColorStop(1, '#0000');
      shadowContext.fillStyle = fade;
      shadowContext.fillRect(0, 0, 128, 128);
    }
    const shadowTexture = new CanvasTexture(shadowCanvas);
    const shadowMaterial = new MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
    const shadow = new Mesh(new PlaneGeometry(3.5, 6.5), shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);
    const key = new DirectionalLight(0xffffff, 3.25);
    key.position.set(1, 7, -5);
    const rim = new DirectionalLight(0xeaffad, 3.4);
    rim.position.set(-4, 3, 5);
    const fill = new DirectionalLight(0xe0f1ff, 1.15);
    fill.position.set(5, 2, 4);
    scene.add(key, rim, fill, new AmbientLight(0xe6f4f7, 1.05));
    let current = 0;
    let lost = false;
    const draw = (view: number) => {
      current = view;
      if (lost) return;
      const progress = view / 100;
      const bearing = 2.66 + progress * 3.24;
      const radius = (7.35 + .6 * Math.cos(progress * Math.PI * 2)) * Math.max(1, 1.2 / camera.aspect);
      camera.position.set(Math.cos(bearing) * radius, 4.3 + Math.sin(progress * Math.PI) * 2.3, Math.sin(bearing) * radius);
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
      shadow.geometry.dispose();
      shadowMaterial.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    };
  }, [onReady]);

  useEffect(() => { render.current?.(position); }, [position]);
  return <canvas ref={canvas} className="car-canvas" aria-hidden="true" />;
}
