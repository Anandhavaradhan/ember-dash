// The sky-road and the three lands it crosses.
import * as THREE from 'three';
import { bake, solid, glow, halo, bend, clock, BEND_GLSL, G } from './gfx.js';
import { rng } from '../sim.js';

const CHUNK = 40;
const COUNT = 6;
export const LAND_LENGTH = 720;

export const LANDS = [
  {
    name: 'Apricot Terraces', top: '#2a7f9e', mid: '#ffc59a', low: '#ffdcb8', sun: '#fff1c4', cloud: '#fff3e6', cloudShade: '#f0a08e',
    light: '#ffe9c9', sky: '#bfe4ee', ground: '#c98a8a', power: 2.5, ambient: 1.55, stars: 0, sunY: 0.17, mote: '#ff9db4', moteFall: 0.5,
    road: ['#f7e3c8', '#efd3b8', '#fbeed8'], base: '#b9737a', grass: '#7fb58a', grassTop: '#d6dc8c', rock: '#a8616d',
  },
  {
    name: 'Jade Monsoon', top: '#06555f', mid: '#8fe0c0', low: '#d8f7da', sun: '#f4ffd8', cloud: '#e4fff0', cloudShade: '#4fae9f',
    light: '#eaffdf', sky: '#b7f2e0', ground: '#2f7d78', power: 2.1, ambient: 1.7, stars: 0, sunY: 0.3, mote: '#e2ff9a', moteFall: -0.3,
    road: ['#cfe3cf', '#bcd8c6', '#dcefd8'], base: '#2f6d6b', grass: '#238a6b', grassTop: '#7fe08e', rock: '#2a5f66',
  },
  {
    name: 'Plum Night', top: '#170d3a', mid: '#a8407f', low: '#ff8f86', sun: '#ffd9e6', cloud: '#c86a9f', cloudShade: '#3a1c5e',
    light: '#ffc6da', sky: '#a58cf0', ground: '#5a2c6e', power: 1.7, ambient: 1.65, stars: 1, sunY: 0.24, mote: '#ffe58a', moteFall: -0.12,
    road: ['#b9a2cf', '#a78fc2', '#cbb5dc'], base: '#4d2c68', grass: '#5b3b8c', grassTop: '#b46bc4', rock: '#432560',
  },
];

// ---- scenery -------------------------------------------------------------
function island(s, r, land, x, y, z, w) {
  s.push([G.disc, land.grass, { p: [x, y, z], s: [w, 0.5, w * 0.85], j: 0.12, top: land.grassTop }]);
  s.push([G.cone, land.base, { p: [x, y - w * 0.62 - 0.2, z], s: [w * 0.95, w * 1.25, w * 0.8], r: [Math.PI, r() * 3, 0], j: 0.14, top: land.rock }]);
}
const flora = [
  (s, g, r, x, y, z, k) => { // blossom tree
    const h = (2.6 + r() * 1.6) * k, lean = (r() - 0.5) * 0.3;
    s.push([G.taper, '#8d5148', { p: [x, y + h / 2, z], s: [0.24 * k, h, 0.24 * k], r: [0, 0, lean], top: '#c98468' }]);
    const tones = [['#f2698a', '#ffc1c4'], ['#ff8f6b', '#ffd9a8'], ['#e9537d', '#ffb3b8']][Math.floor(r() * 3)];
    for (let i = 0; i < 5; i++) {
      const a = i * 1.35 + r(), q = (0.85 + r() * 0.65) * k;
      s.push([G.ico, tones[0], { p: [x - lean * h * 0.5 + Math.cos(a) * 0.95 * k, y + h + (r() - 0.2) * k, z + Math.sin(a) * 0.95 * k], s: [q * 1.15, q * 0.82, q], j: 0.2, top: tones[1] }]);
    }
  },
  (s, g, r, x, y, z, k) => { // parasol mushroom, or fan palm
    const h = (3 + r() * 2.6) * k;
    if (r() < 0.5) {
      s.push([G.taper, '#d7efd2', { p: [x, y + h / 2, z], s: [0.3 * k, h, 0.3 * k] }]);
      s.push([G.cone, '#0f8f7c', { p: [x, y + h + 0.35 * k, z], s: [2 * k, 1.1 * k, 2 * k], j: 0.12, top: '#a8f0a0' }]);
      g.push([G.disc, '#baffb8', { p: [x, y + h - 0.2 * k, z], s: [1.6 * k, 0.05, 1.6 * k], boost: 1.05 }]);
    } else {
      s.push([G.taper, '#2f6d5a', { p: [x, y + h / 2, z], s: [0.2 * k, h, 0.2 * k], r: [0, 0, 0.08], top: '#7fbf7f' }]);
      for (let i = 0; i < 8; i++) s.push([G.cone4, '#0d7a5e', { p: [x + Math.cos(i * 0.785) * 1.1 * k, y + h - 0.1 * k, z + Math.sin(i * 0.785) * 1.1 * k], s: [0.38 * k, 2.5 * k, 0.07], r: [Math.PI / 2 + 0.35, 0, -i * 0.785 + Math.PI / 2, 'YXZ'], top: '#a5f58a' }]);
    }
  },
  (s, g, r, x, y, z, k) => { // crystals, or a bare tree with light fruit
    if (r() < 0.55) {
      for (let i = 0; i < 4; i++) {
        const h = (1.4 + r() * 2.8) * k, a = r() * 6.28;
        (i ? s : g).push([G.octa, ['#8a5cf0', '#ff6fb0', '#6fa8ff'][i % 3], { p: [x + Math.cos(a) * 0.7 * k, y + h * 0.55, z + Math.sin(a) * 0.7 * k], s: [0.36 * k, h * 0.75, 0.36 * k], r: [Math.cos(a) * 0.3, 0, -Math.sin(a) * 0.35], top: '#ffd6f2', boost: i ? 1 : 0.95 }]);
      }
    } else {
      const h = 3.4 * k;
      s.push([G.taper, '#2c1748', { p: [x, y + h / 2, z], s: [0.26 * k, h, 0.26 * k], top: '#6a3f86' }]);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257 + r(), q = (1 + r() * 0.8) * k;
        s.push([G.taper, '#46286a', { p: [x + Math.cos(a) * q * 0.55, y + h * 0.85 + q * 0.3, z + Math.sin(a) * q * 0.55], s: [0.09 * k, q * 1.4, 0.09 * k], r: [Math.sin(a) * 0.95, 0, -Math.cos(a) * 0.95] }]);
        g.push([G.ico, '#ffb86b', { p: [x + Math.cos(a) * q, y + h * 0.78 + q * 0.4, z + Math.sin(a) * q], s: 0.2 * k, boost: 1.5 }]);
      }
    }
  },
];

function buildChunk(index, seed) {
  const land = LANDS[index];
  const r = rng(seed * 977 + index * 31 + 3);
  const s = [], g = [];
  // paving
  for (let z = 0; z < CHUNK; z += 4) {
    for (let lane = 0; lane < 3; lane++) {
      s.push([G.box, land.road[Math.floor(r() * 3)], { p: [(lane - 1) * 2.4, -0.1 - r() * 0.025, -z - 2], s: [2.3, 0.2, 3.9], j: 0.015 }]);
    }
    for (const k of [-1, 1]) if (r() < 0.86) s.push([G.box, land.road[0], { p: [k * 3.92, 0.02 + r() * 0.1, -z - 2 + (r() - 0.5) * 0.4], s: [0.46, 0.4, 3.1 + r() * 0.6], r: [0, (r() - 0.5) * 0.06, 0], j: 0.07, top: land.road[2] }]);
  }
  s.push([G.box, land.base, { p: [0, -0.42, -CHUNK / 2], s: [8.1, 0.5, CHUNK] }]);
  for (let i = 0; i < 9; i++) {
    const h = 3.6 + r() * 3.4;
    s.push([G.cone, land.base, { p: [(r() - 0.5) * 3.4, -0.9 - h * 0.57, -(i + 0.5) * (CHUNK / 9)], s: [2.2 + r() * 1.2, h, 2.4 + r()], r: [Math.PI, r() * 3, 0], j: 0.12, top: land.rock }]);
  }
  // lantern posts, twenty metres apart to match the flames in World
  for (const z of [-10, -30]) for (const k of [-1, 1]) {
    s.push([G.taper, '#4b2b4f', { p: [k * 4.5, 1, z], s: [0.12, 2.6, 0.12] }], [G.box, '#4b2b4f', { p: [k * 4.36, 2.34, z], s: [0.5, 0.1, 0.12] }]);
    s.push([G.cone, '#d8574f', { p: [k * 4.16, 2.42, z], s: [0.36, 0.26, 0.36], top: '#ff9a72' }], [G.disc, '#d8574f', { p: [k * 4.16, 1.72, z], s: [0.2, 0.08, 0.2] }]);
  }
  // islands on both sides
  for (const k of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const w = 2.4 + r() * 2.6;
      const x = k * (6.4 + w + r() * 4 + (i % 2) * 5), y = -1.8 + r() * 1.8, z = -6 - i * 13 - r() * 5;
      island(s, r, land, x, y, z, w);
      const n = 1 + Math.floor(r() * 2);
      for (let t = 0; t < n; t++) flora[index](s, g, r, x + (r() - 0.5) * w * 0.9, y + 0.2, z + (r() - 0.5) * w * 0.7, 0.75 + r() * 0.5);
      for (let t = 0; t < 3; t++) s.push([G.ico0, land.rock, { p: [x + (r() - 0.5) * w * 1.5, y + 0.3, z + (r() - 0.5) * w * 1.1], s: 0.2 + r() * 0.35, j: 0.2, top: land.road[1] }]);
    }
    const w = 7 + r() * 6;
    const x = k * (32 + r() * 22), y = -9 + r() * 15, z = -r() * CHUNK;
    island(s, r, land, x, y, z, w);
    for (let t = 0; t < 4; t++) flora[index](s, g, r, x + (r() - 0.5) * w * 1.2, y + 0.2, z + (r() - 0.5) * w, 1.5 + r());
    if (index === 1) g.push([G.box, '#d9fff0', { p: [x - k * w * 0.8, y - 14, z], s: [1.5, 28, 0.3], top: '#ffffff', boost: 0.85 }]); // waterfall
  }
  // an old aqueduct over the road
  if (seed % 3 === 0) {
    const z = -20;
    for (const k of [-1, 1]) s.push([G.taper, land.base, { p: [k * 6.2, 2, z], s: [0.95, 12, 1.1], j: 0.12, top: land.road[1] }]);
    s.push([G.arc, land.road[1], { p: [0, 7.4, z], s: [6.1, 3.4, 6], j: 0.05, top: land.road[2] }], [G.box, land.road[0], { p: [0, 11.2, z], s: [15.5, 0.7, 2], j: 0.16, top: land.road[2] }]);
    for (let i = 0; i < 6; i++) s.push([G.cone4, land.grass, { p: [-6 + i * 2.3 + r(), 10.3 - r() * 0.6, z + 0.95], s: [0.3, 1.3 + r() * 1.6, 0.14], r: [Math.PI, 0, 0], top: land.grassTop }]);
  }
  return { solid: bake(s, r), glow: g.length ? bake(g, r) : null };
}

// ---- sky -----------------------------------------------------------------
// Cloud noise is baked once into a repeating texture, so a cloud costs one
// lookup for each pixel and not sixteen hashes.
function noiseTexture() {
  const N = 256, CELLS = 8, data = new Uint8Array(N * N * 4), r = rng(4242);
  const grids = [0, 1, 2, 3].map((o) => Float32Array.from({ length: (CELLS << o) ** 2 }, r));
  const at = (o, x, y) => {
    const n = CELLS << o, g = grids[o], u = (x / N) * n, w = (y / N) * n, i = Math.floor(u), j = Math.floor(w);
    let a = u - i, b = w - j;
    a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const q = (s, t) => g[(t % n) * n + (s % n)];
    return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const v = at(0, x, y) * 0.5 + at(1, x, y) * 0.25 + at(2, x, y) * 0.125 + at(3, x, y) * 0.0625;
    data.set([v * 255, at(0, x, y) * 255, 0, 255], (y * N + x) * 4);
  }
  const t = new THREE.DataTexture(data, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
const NOISE = /* glsl */ `
  uniform sampler2D uNoise;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { return texture2D(uNoise, p * 0.125).g; }
  float fbm(vec2 p) { return texture2D(uNoise, p * 0.125).r; }`;

const m4 = new THREE.Matrix4();
const tint = new THREE.Color();

export class World {
  constructor(scene) {
    this.scene = scene;
    this.mix = {};
    for (const k of ['top', 'mid', 'low', 'sun', 'cloud', 'cloudShade', 'light', 'sky', 'ground', 'mote']) this.mix[k] = new THREE.Color(LANDS[0][k]);
    for (const k of ['power', 'ambient', 'stars', 'sunY', 'moteFall']) this.mix[k] = LANDS[0][k];
    scene.fog = new THREE.Fog(this.mix.low, 55, 205);

    this.hemi = new THREE.HemisphereLight(this.mix.sky, this.mix.ground, 1.5);
    this.sun = new THREE.DirectionalLight(this.mix.light, 2.4);
    this.sun.position.set(-9, 17, 9);
    this.sun.target.position.set(0, 0, -14);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1536, 1536);
    Object.assign(this.sun.shadow.camera, { left: -16, right: 16, top: 34, bottom: -18, near: 1, far: 70 });
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.03;
    scene.add(this.hemi, this.sun, this.sun.target);

    const m = this.mix;
    this.skyUniforms = { uNoise: { value: noiseTexture() }, uTime: clock, uTop: { value: m.top }, uMid: { value: m.mid }, uLow: { value: m.low }, uSun: { value: m.sun }, uCloud: { value: m.cloud }, uShade: { value: m.cloudShade }, uStars: { value: 0 }, uSunY: { value: 0.17 }, uBend: bend };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: this.skyUniforms,
      vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }',
      fragmentShader: /* glsl */ `
        varying vec3 vDir; uniform vec3 uTop, uMid, uLow, uSun, uCloud, uShade; uniform float uTime, uStars, uSunY; uniform vec2 uBend;
        ${NOISE}
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 c = mix(uLow, uMid, smoothstep(-0.02, 0.16, h));
          c = mix(c, uTop, smoothstep(0.1, 0.62, h));
          vec3 sd = normalize(vec3(0.26 - uBend.x * 160.0, uSunY, -1.0));
          float a = acos(clamp(dot(d, sd), -1.0, 1.0));
          c += uSun * (0.5 * exp(-a * 5.5) + 0.35 * exp(-a * 18.0));
          float disc = smoothstep(0.093, 0.088, a);
          float bands = uStars > 0.5 ? 1.0 - 0.16 * smoothstep(0.45, 0.62, noise(d.xy * 26.0)) : 1.0;
          c = mix(c, uSun * 1.35 * bands, disc);
          vec2 p = d.xz / (h + 0.16);
          float w = fbm(p * vec2(0.8, 1.7) + vec2(uTime * 0.012, 0.0));
          float cl = smoothstep(0.5, 0.78, w) * smoothstep(0.02, 0.16, h) * (1.0 - smoothstep(0.55, 0.95, h));
          vec3 cc = mix(uShade, uCloud, smoothstep(0.5, 0.86, fbm(p * vec2(0.8, 1.7) + vec2(uTime * 0.012, 0.09))));
          c = mix(c, cc, cl * 0.78 * (1.0 - disc * 0.5));
          if (uStars > 0.01) {
            vec2 g = vec2(atan(d.x, -d.z) * 46.0, h * 60.0), id = floor(g);
            float n = hash(id);
            float s = smoothstep(0.12, 0.0, length(fract(g) - 0.5 - (vec2(hash(id + 3.0), hash(id + 7.0)) - 0.5) * 0.7)) * step(0.86, n);
            c += s * uStars * smoothstep(0.12, 0.4, h) * (0.6 + 0.6 * sin(uTime * 2.0 + n * 90.0)) * (1.0 - cl);
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    sky.frustumCulled = false;
    sky.renderOrder = 20; // after the solid things, so hidden sky is never shaded
    scene.add(sky);

    this.seaUniforms = { ...this.skyUniforms, uS: { value: 0 } };
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 460, 60, 60).rotateX(-Math.PI / 2).translate(0, -21, -200), new THREE.ShaderMaterial({
      uniforms: this.seaUniforms,
      vertexShader: `varying vec3 vW; ${BEND_GLSL} void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * bendWorld(w); }`,
      fragmentShader: /* glsl */ `
        varying vec3 vW; uniform vec3 uLow, uCloud, uShade, uMid; uniform float uTime, uS;
        ${NOISE}
        void main() {
          vec2 p = vec2(vW.x, vW.z - uS * 0.6) * 0.032;
          float n = fbm(p + fbm(p * 0.7 + uTime * 0.02) * 1.4);
          vec3 c = mix(uShade, mix(uMid, uCloud, 0.6), smoothstep(0.28, 0.72, n));
          c = mix(c, uLow, smoothstep(40.0, 190.0, length(vW.xz)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    sea.frustumCulled = false;
    sea.renderOrder = 10;
    scene.add(sea);

    // Three looks for each land, built once and reused.
    this.bank = LANDS.map((_, i) => [0, 1, 2, 4].map((k) => buildChunk(i, k)));
    this.chunks = Array.from({ length: COUNT }, () => {
      const a = new THREE.Mesh(this.bank[0][0].solid, solid);
      const b = new THREE.Mesh(this.bank[0][0].solid, glow);
      a.receiveShadow = true;
      a.castShadow = true;
      a.frustumCulled = b.frustumCulled = false;
      scene.add(a, b);
      return { a, b, index: null };
    });

    // lantern flames that catch as you come near
    const n = (COUNT * CHUNK) / 10;
    this.flames = new THREE.InstancedMesh(bake([[G.ball, '#ff9a3d', { s: [0.17, 0.24, 0.17], top: '#fff2b0', boost: 1.9 }]]), glow, n);
    this.pools = new THREE.InstancedMesh(poolGeometry(), halo, n);
    for (const x of [this.flames, this.pools]) { x.frustumCulled = false; x.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(x); }

    this.motes = this.buildMotes();
    scene.add(this.motes);
    this.landIndex = 0;
  }

  buildMotes() {
    const n = 260, p = new Float32Array(n * 3), k = new Float32Array(n);
    for (let i = 0; i < n; i++) { p.set([Math.random() * 44, Math.random() * 16, Math.random() * 70], i * 3); k[i] = Math.random(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('k', new THREE.BufferAttribute(k, 1));
    this.moteUniforms = { uTime: clock, uS: { value: 0 }, uFall: { value: 0 }, uColour: { value: this.mix.mote }, uScale: { value: 900 }, uBend: bend };
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: this.moteUniforms,
      vertexShader: /* glsl */ `
        attribute float k; varying float vA; uniform float uTime, uS, uFall, uScale; ${BEND_GLSL}
        void main() {
          vec3 p = position;
          p.x = mod(p.x + sin(uTime * 0.7 + k * 40.0) * 1.2, 44.0) - 22.0;
          p.y = mod(p.y - uFall, 16.0) - 2.0;
          p.z = mod(p.z + uS, 70.0) - 64.0;
          vec4 mv = viewMatrix * bendWorld(vec4(p, 1.0));
          vA = (0.55 + 0.45 * sin(uTime * 2.0 + k * 60.0)) * smoothstep(-64.0, -45.0, p.z) * smoothstep(-1.5, -5.0, mv.z);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uScale * (0.05 + 0.08 * k) / max(1.0, -mv.z);
        }`,
      fragmentShader: 'varying float vA; uniform vec3 uColour; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uColour * 1.25, smoothstep(0.5, 0.2, d) * vA * 0.85);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    }));
    m.frustumCulled = false;
    return m;
  }

  landAt(s) {
    return Math.floor(Math.max(0, s) / LAND_LENGTH) % LANDS.length;
  }

  update(s, dt, halos) {
    // place chunks
    const first = Math.floor((s - 14) / CHUNK);
    for (let i = 0; i < COUNT; i++) {
      const index = first + i;
      const c = this.chunks[((index % COUNT) + COUNT) % COUNT];
      if (c.index !== index) {
        c.index = index;
        const bank = this.bank[this.landAt(index * CHUNK)];
        const pick = bank[(((index * 7 + 5) % 11) + 11) % 11 % bank.length];
        c.a.geometry = pick.solid;
        c.b.visible = !!pick.glow;
        if (pick.glow) c.b.geometry = pick.glow;
      }
      c.a.position.z = c.b.position.z = s - index * CHUNK;
      c.a.castShadow = i < 2; // shadows reach about forty metres
    }
    // lanterns
    const base = Math.floor((s - 14) / 20) * 20 + 10;
    for (let i = 0; i < this.flames.count; i++) {
      const at = base + Math.floor(i / 2) * 20;
      const x = (i % 2 ? 1 : -1) * 4.16;
      const u = THREE.MathUtils.clamp((s + 26 - at) / 9, 0, 1);
      const pop = u * (1 + Math.sin(u * Math.PI) * 0.7) * (1 + Math.sin(clock.value * 11 + i * 2) * 0.07 * u);
      m4.makeScale(pop + 1e-4, pop + 1e-4, pop + 1e-4).setPosition(x, 2.04, s - at);
      this.flames.setMatrixAt(i, m4);
      if (halos && u > 0) halos.add(x, 2.04, s - at, 0.62 * pop, 0.27 * pop, 0.07 * pop, 2.6);
      m4.makeScale(pop + 1e-4, 1, pop + 1e-4).setPosition(x * 0.86, 0.035, s - at);
      this.pools.setMatrixAt(i, m4);
    }
    this.flames.instanceMatrix.needsUpdate = this.pools.instanceMatrix.needsUpdate = true;

    // blend the light towards the land underfoot
    const land = LANDS[this.landAt(s + 30)];
    const k = 1 - Math.exp(-dt * 0.9);
    for (const key in this.mix) {
      if (this.mix[key].isColor) this.mix[key].lerp(tint.set(land[key]), k);
      else this.mix[key] += (land[key] - this.mix[key]) * k;
    }
    const m = this.mix;
    this.scene.fog.color.copy(m.low);
    this.hemi.color.copy(m.sky);
    this.hemi.groundColor.copy(m.ground);
    this.hemi.intensity = m.ambient;
    this.sun.color.copy(m.light);
    this.sun.intensity = m.power;
    this.skyUniforms.uStars.value = m.stars;
    this.skyUniforms.uSunY.value = m.sunY;
    this.seaUniforms.uS.value = s;
    this.moteUniforms.uS.value = s;
    this.moteUniforms.uFall.value += m.moteFall * dt * 2;
    bend.value.x = Math.sin(s / 170) * 0.00085 + Math.sin(s / 71) * 0.0003;
    bend.value.y = 0.00085 + Math.sin(s / 240) * 0.00035;
  }
}

function poolGeometry() {
  const g = new THREE.CircleGeometry(1.9, 20).rotateX(-Math.PI / 2);
  const c = new Float32Array(g.attributes.position.count * 3);
  c.set([0.55, 0.24, 0.07]); // bright in the middle, nothing at the rim
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}
