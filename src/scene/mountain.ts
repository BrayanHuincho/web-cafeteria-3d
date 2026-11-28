import * as THREE from 'three';

const MAX_M = 2000;
const PEAK = 1.6;

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number, y: number) => {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const ridged = (x: number, y: number) => {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < 5; i++) { v += a * (1 - Math.abs(noise(x * f, y * f) * 2 - 1)); f *= 2.03; a *= 0.5; }
  return v;
};

const vert = `
varying float vH; varying vec3 vN; varying vec3 vP;
void main(){ vH = position.y; vN = normalMatrix * normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const frag = `
uniform float uLevel; uniform float uPeak; uniform float uTime;
varying float vH; varying vec3 vN; varying vec3 vP;
void main(){
  float h = vH / uPeak;
  vec3 n = normalize(vN);
  float light = .35 + .65 * max(dot(n, normalize(vec3(-.5, .8, .4))), 0.);
  vec3 col = mix(vec3(.05, .035, .025), vec3(.2, .14, .1), h) * light;
  float m = h * 20.;
  float line = 1. - smoothstep(0., fwidth(m) * 1.2, abs(fract(m - .5) - .5));
  col += line * vec3(.55, .45, .35) * .35;
  float d = abs(h - uLevel);
  float ring = 1. - smoothstep(0., fwidth(h) * 2.5, d);
  col = mix(col, col * 1.25 + vec3(.06, .03, 0.), step(uLevel, h));
  col += ring * vec3(1., .45, .1) * 1.3;
  col += exp(-d * 40.) * vec3(1., .48, .1) * .18;
  float edge = smoothstep(1., .72, length(vP.xz) / 2.6);
  gl_FragColor = vec4(col, edge);
}`;

export function createMountain(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 3.1, 5.6);
  camera.lookAt(0, 0.55, 0);

  const geo = new THREE.PlaneGeometry(5.2, 5.2, 220, 220);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
    const mass = Math.exp(-r * r * 0.55);
    const detail = ridged(x * 0.9 + 3, z * 0.9 + 7);
    pos.setY(i, Math.max(0, mass * (0.55 + detail * 0.75) * PEAK * 0.95));
  }
  let top = 0; for (let i = 0; i < pos.count; i++) top = Math.max(top, pos.getY(i));
  for (let i = 0; i < pos.count; i++) pos.setY(i, (pos.getY(i) / top) * PEAK);
  geo.computeVertexNormals();

  const uniforms = { uLevel: { value: 0 }, uPeak: { value: PEAK }, uTime: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  let visible = true, target = 0;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    uniforms.uTime.value += dt;
    uniforms.uLevel.value += (target - uniforms.uLevel.value) * (1 - Math.pow(0.02, dt));
    if (!reduced) mesh.rotation.y += dt * 0.08;
    renderer.render(scene, camera);
  });

  return {
    setLevel(m: number) { target = Math.min(1, Math.max(0, m / MAX_M)); },
    dispose() { renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect(); renderer.dispose(); },
  };
}
