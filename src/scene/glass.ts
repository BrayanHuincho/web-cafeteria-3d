import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface Layer { key: string; color: string; amount: number }

const H = 2.3, R_BOT = 0.62, R_TOP = 0.8, BASE = 0.22, WALL = 0.05;
const rAt = (y: number) => R_BOT + (R_TOP - R_BOT) * (y / H);
const KEYS = ['caramel', 'choco', 'espresso', 'milk', 'foam'] as const;

function layerGeo(rTop: number, rBot: number, h: number, col: THREE.Color, below: THREE.Color | null) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, h, 64, 6, false);
  const pos = geo.attributes.position, colors = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) + h / 2) / h;
    tmp.copy(col);
    if (below) tmp.lerp(below, Math.max(0, 1 - t / 0.35) * 0.55);
    colors.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

export function createGlass(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const bg = document.createElement('canvas'); bg.width = 512; bg.height = 512;
  const bctx = bg.getContext('2d')!;
  const bgr = bctx.createRadialGradient(256, 300, 10, 256, 300, 360);
  bgr.addColorStop(0, '#4a2a14'); bgr.addColorStop(.45, '#1b130d'); bgr.addColorStop(1, '#0d0a08');
  bctx.fillStyle = bgr; bctx.fillRect(0, 0, 512, 512);
  const bgTex = new THREE.CanvasTexture(bg); bgTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = bgTex;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 2.1, 7.4);
  camera.lookAt(0, 1.05, 0);

  const rim = new THREE.DirectionalLight(0xff9a4a, 3); rim.position.set(-3, 3, -4); scene.add(rim);
  const key = new THREE.DirectionalLight(0xfff1e0, 1.6); key.position.set(3, 4, 4); scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));

  const root = new THREE.Group(); scene.add(root);

  const prof: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(R_BOT - 0.03, 0), new THREE.Vector2(R_BOT, 0.03)];
  for (let i = 1; i <= 16; i++) { const y = (i / 16) * H; prof.push(new THREE.Vector2(rAt(y), y)); }
  prof.push(new THREE.Vector2(R_TOP - WALL / 2, H + 0.015));
  for (let i = 16; i >= 0; i--) { const y = BASE + (i / 16) * (H - BASE); prof.push(new THREE.Vector2(rAt(y) - WALL, y)); }
  prof.push(new THREE.Vector2(0, BASE));
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: 0.015, thickness: 0.12, ior: 1.45, specularIntensity: 1, envMapIntensity: 2.2, clearcoat: 1, clearcoatRoughness: 0.02, attenuationColor: new THREE.Color('#fff6ea'), attenuationDistance: 3 });
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 96), glassMat);
  glass.renderOrder = 2;
  root.add(glass);

  const mats: Record<string, THREE.MeshPhysicalMaterial> = {};
  const meshes: Record<string, THREE.Mesh> = {};
  const cur: Record<string, { amount: number; color: THREE.Color }> = {};
  const goal: Record<string, { amount: number; color: THREE.Color }> = {};
  KEYS.forEach((k) => {
    mats[k] = new THREE.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, roughness: k === 'foam' ? 0.85 : 0.3, clearcoat: k === 'foam' ? 0 : 0.4, sheen: k === 'foam' ? 1 : 0 });
    meshes[k] = new THREE.Mesh(new THREE.BufferGeometry(), mats[k]);
    root.add(meshes[k]);
    cur[k] = { amount: 0, color: new THREE.Color('#000') };
    goal[k] = { amount: 0, color: new THREE.Color('#000') };
  });

  const ice = new THREE.Group();
  const iceMat = new THREE.MeshPhysicalMaterial({ color: 0xdcecf2, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 1, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: 1.8 });
  const iceGeo = new THREE.BoxGeometry(0.34, 0.32, 0.34, 2, 2, 2);
  const ip = iceGeo.attributes.position;
  for (let i = 0; i < ip.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(ip, i); v.multiplyScalar(1 - 0.12 * (Math.abs(v.x * v.y * v.z) > 0.004 ? 1 : 0)); ip.setXYZ(i, v.x, v.y, v.z); }
  iceGeo.computeVertexNormals();
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(iceGeo, iceMat);
    const a = (i / 5) * Math.PI * 2;
    m.position.set(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3);
    m.rotation.set(a * 1.3, a, a * 0.7);
    m.userData.y = (i % 3) * 0.28;
    ice.add(m);
  }
  root.add(ice);
  let iced = false, iceK = 0, size = 1, sizeK = 1;

  const streamMat = new THREE.MeshPhysicalMaterial({ color: 0x2b1208, roughness: 0.2, clearcoat: 1 });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1, 20, 1, true), streamMat);
  stream.visible = false; root.add(stream);
  let pourT = 1;
  const pour = (color: string) => { streamMat.color.set(color); pourT = 0; };

  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const g = sh.getContext('2d')!; const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(0,0,0,.6)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.01; root.add(shadow);

  const setLayers = (layers: Layer[], opts: { iced: boolean; size: number }) => {
    KEYS.forEach((k) => { goal[k].amount = 0; });
    layers.forEach((l) => { goal[l.key].amount = l.amount; goal[l.key].color.set(l.color); });
    iced = opts.iced; size = opts.size;
  };

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 9.6 : 8.2;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  let drag = false, px = 0, vel = 0.25, rotY = 0.4;
  canvas.addEventListener('pointerdown', (e) => { drag = true; px = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; vel = (e.clientX - px) * 0.01 / 0.016; px = e.clientX; });
  canvas.addEventListener('pointerup', () => { drag = false; });
  canvas.style.cursor = 'grab'; canvas.style.touchAction = 'pan-y';

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
  const clock = new THREE.Clock();
  const usable = H - BASE - 0.12;

  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    const k = 1 - Math.pow(0.004, dt);
    let y = BASE;
    let prev: THREE.Color | null = null;
    KEYS.forEach((key) => {
      const c = cur[key], gl = goal[key];
      const moving = Math.abs(gl.amount - c.amount) > 1e-4 || (gl.amount > 0 && !c.color.equals(gl.color));
      c.amount += (gl.amount - c.amount) * k;
      if (gl.amount > 0) c.color.lerp(gl.color, k);
      if (Math.abs(gl.amount - c.amount) < 1e-4) c.amount = gl.amount;
      const h = c.amount * usable;
      const m = meshes[key];
      m.visible = h > 0.004;
      if (m.visible) {
        const r0 = rAt(y) - WALL - 0.004, r1 = rAt(y + h) - WALL - 0.004;
        if (moving || m.userData.prev !== prev?.getHex() || m.userData.y !== y) {
          m.geometry.dispose();
          m.geometry = layerGeo(r1, r0, h, c.color, prev);
          m.userData.prev = prev?.getHex(); m.userData.y = y;
        }
        m.position.y = y + h / 2;
        prev = c.color;
      }
      y += h;
    });
    iceK += ((iced ? 1 : 0) - iceK) * k;
    ice.visible = iceK > 0.02;
    ice.children.forEach((m, i) => {
      m.position.y = Math.max(BASE + 0.2, y - 0.05 - m.userData.y * 0.6) + Math.sin(t * 1.4 + i) * 0.015;
      m.scale.setScalar(iceK);
    });
    if (pourT < 1) {
      pourT = Math.min(1, pourT + dt / 1.1);
      const top = H + 1.6, bottom = y;
      const head = Math.min(1, pourT / 0.25), tail = Math.max(0, (pourT - 0.7) / 0.3);
      const y0 = top - (top - bottom) * head, y1 = top - (top - bottom) * tail;
      stream.visible = y1 - y0 > 0.01;
      stream.scale.set(1, Math.max(0.001, y1 - y0), 1);
      stream.position.set(0.08, (y0 + y1) / 2, 0);
    } else stream.visible = false;
    sizeK += (size - sizeK) * k;
    root.scale.setScalar(sizeK);

    if (!drag) vel += (0.25 - vel) * 0.03;
    rotY += vel * dt;
    root.rotation.y = rotY;
    renderer.render(scene, camera);
  });

  return { setLayers, pour, dispose() { renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect(); renderer.dispose(); pmrem.dispose(); } };
}
