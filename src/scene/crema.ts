import * as THREE from 'three';

const TRAIL = 14;

const frag = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uPour;
uniform vec4 uTrail[${TRAIL}];
varying vec2 vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0., a = .5; mat2 r = mat2(.8, .6, -.6, .8); for (int i = 0; i < 4; i++){ v += a * noise(p); p = r * p * 2.02; a *= .5; } return v; }
vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c) * p; }

vec2 warp(vec2 p){
  float r = length(p);
  return rot(p, .35 / (r + .6) + uTime * .04);
}

float ripples(vec2 p){
  float asp = uRes.x / uRes.y, v = 0.;
  for (int i = 0; i < ${TRAIL}; i++){
    vec4 t = uTrail[i];
    float age = uTime - t.w;
    if (t.z <= 0. || age > 3.) continue;
    vec2 c = (t.xy - .5) * vec2(asp, 1.);
    float d = length(p - c);
    float front = age * .32;
    float band = exp(-pow((d - front) * 9., 2.));
    v += sin((d - front) * 38.) * band * t.z * exp(-age * 1.1);
  }
  return v;
}

float height(vec2 p){
  vec2 q = vec2(fbm(p * 1.6 + uTime * .04), fbm(p * 1.6 - uTime * .03 + 4.));
  return fbm(p * 2.3 + q * 1.3);
}

void main(){
  float asp = uRes.x / uRes.y;
  vec2 p0 = (vUv - .5) * vec2(asp, 1.);
  vec2 p = warp(p0);

  float h = height(p);
  vec2 e = vec2(.006, 0.);
  vec3 n = normalize(vec3(h - height(p + e.xy), h - height(p + e.yx), .07));
  vec2 er = vec2(.003, 0.);
  float rip = ripples(p0);
  n = normalize(n + vec3(rip - ripples(p0 + er.xy), rip - ripples(p0 + er.yx), 0.) * .8);

  vec3 deep = vec3(.07, .035, .018);
  vec3 crema = vec3(.48, .25, .11);
  vec3 tiger = vec3(.78, .48, .24);
  vec3 col = mix(deep, crema, smoothstep(.25, .7, h));
  col = mix(col, tiger, smoothstep(.62, .82, h) * .7);
  float micro = fbm(p * 26. + uTime * .05);
  col *= .9 + micro * .22;

  float r = length(p);
  float milkEdge = uPour * 1.25;
  float marble = fbm(p * 5. + vec2(uTime * .06, 0.));
  float milk = smoothstep(milkEdge, milkEdge - .25, r + (marble - .5) * .35) * smoothstep(0., .08, uPour);
  float ang = atan(p.y, p.x);
  float wave = r * 6. - marble * 1.4 + sin(ang * 2. + r * 4.) * .25;
  float rings = smoothstep(.3, .5, fract(wave)) * smoothstep(.75, .5, fract(wave)) * smoothstep(.35, .95, uPour) * smoothstep(milkEdge - .05, milkEdge - .45, r);
  vec3 milkCol = mix(vec3(.94, .86, .73), vec3(.66, .42, .23), rings * .65);
  col = mix(col, milkCol, milk * .95);

  vec3 L = normalize(vec3(-.4, .5, .75));
  float spec = pow(max(dot(reflect(-L, n), vec3(0, 0, 1)), 0.), 160.);
  col += spec * vec3(1., .8, .6) * .07;
  col += max(rip, 0.) * vec3(.9, .6, .35) * .09;
  col *= .9 + .18 * max(dot(n, L), 0.);

  float v = smoothstep(1.15, .25, length(p0 * vec2(1. / max(asp, 1.), 1.)) );
  col *= mix(.28, 1., v);
  col += (hash(vUv * uRes + uTime) - .5) * .025;
  gl_FragColor = vec4(col, 1.);
}`;

export function createCrema(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1) * 0.65);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const trail = Array.from({ length: TRAIL }, () => new THREE.Vector4(0.5, 0.5, 0, -10));
  const uniforms = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uPour: { value: 0 },
    uTrail: { value: trail },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, fragmentShader: frag,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  let head = 0, last = { x: -1, y: -1 };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    const d = Math.hypot(x - last.x, y - last.y);
    if (d < 0.035) return;
    last = { x, y };
    trail[head].set(x, y, Math.min(1, 0.45 + d * 4), uniforms.uTime.value);
    head = (head + 1) % TRAIL;
  };
  addEventListener('pointermove', onMove, { passive: true });

  let target = 0, visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  renderer.setAnimationLoop(() => {
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    uniforms.uTime.value += reduced ? 0 : dt;
    uniforms.uPour.value += (target - uniforms.uPour.value) * (1 - Math.pow(0.001, dt));
    renderer.render(scene, camera);
  });

  return {
    setPour(p: number) { target = p; },
    dispose() { renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); },
  };
}
