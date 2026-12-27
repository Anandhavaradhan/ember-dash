// Shared drawing helpers: materials that bend with the road, and a small
// "bake" tool that merges coloured primitives into one geometry.
import * as THREE from 'three';

export const bend = { value: new THREE.Vector2(0, 0.0009) };
export const clock = { value: 0 };

export const BEND_GLSL = /* glsl */ `
  uniform vec2 uBend;
  vec4 bendWorld(vec4 w) {
    float d = min(0.0, w.z);
    w.x += uBend.x * d * d;
    w.y -= uBend.y * d * d;
    return w;
  }
`;

function bendable(material) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uBend = bend;
    shader.vertexShader = BEND_GLSL + shader.vertexShader.replace('#include <project_vertex>', /* glsl */ `
      vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      mvPosition = viewMatrix * bendWorld(modelMatrix * mvPosition);
      gl_Position = projectionMatrix * mvPosition;`);
  };
  return material;
}

export const solid = bendable(new THREE.MeshLambertMaterial({ vertexColors: true }));
export const glow = bendable(new THREE.MeshBasicMaterial({ vertexColors: true }));
export const halo = bendable(new THREE.MeshBasicMaterial({
  vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
}));

const v = new THREE.Vector3();
const m4 = new THREE.Matrix4();
const q = new THREE.Quaternion();
const e = new THREE.Euler();

// part: [geometry, colour, { p, r, s, j, top, boost }]
//   j     random push on each corner, for rough shapes
//   top   second colour, blended in towards the top of the part
//   boost multiplies the colour past 1 so that it blooms
export function bake(parts, random = Math.random) {
  const pos = [], nor = [], col = [];
  for (const [geo, colour, o = {}] of parts) {
    let g = geo.clone();
    if (o.j) {
      const seen = new Map();
      const a = g.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const k = `${a.getX(i).toFixed(3)},${a.getY(i).toFixed(3)},${a.getZ(i).toFixed(3)}`;
        if (!seen.has(k)) seen.set(k, [(random() - 0.5) * o.j, (random() - 0.5) * o.j, (random() - 0.5) * o.j]);
        const d = seen.get(k);
        a.setXYZ(i, a.getX(i) + d[0], a.getY(i) + d[1], a.getZ(i) + d[2]);
      }
    }
    if (g.index) g = g.toNonIndexed();
    const s = o.s ?? 1;
    const [sx, sy, sz] = Array.isArray(s) ? s : [s, s, s];
    m4.compose(v.set(...(o.p ?? [0, 0, 0])), q.setFromEuler(e.set(...(o.r ?? [0, 0, 0]))), new THREE.Vector3(sx, sy, sz));
    g.computeBoundingBox();
    const { min, max } = g.boundingBox;
    const c1 = new THREE.Color(colour).multiplyScalar(o.boost ?? 1);
    const c2 = o.top ? new THREE.Color(o.top).multiplyScalar(o.boost ?? 1) : c1;
    const src = g.attributes.position;
    const start = pos.length;
    for (let i = 0; i < src.count; i++) {
      const u = (src.getY(i) - min.y) / Math.max(1e-6, max.y - min.y);
      v.fromBufferAttribute(src, i).applyMatrix4(m4);
      pos.push(v.x, v.y, v.z);
      col.push(c1.r + (c2.r - c1.r) * u, c1.g + (c2.g - c1.g) * u, c1.b + (c2.b - c1.b) * u);
    }
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = start; i < pos.length; i += 9) {
      a.set(pos[i], pos[i + 1], pos[i + 2]);
      b.set(pos[i + 3], pos[i + 4], pos[i + 5]).sub(a);
      c.set(pos[i + 6], pos[i + 7], pos[i + 8]).sub(a);
      b.cross(c).normalize();
      for (let k = 0; k < 3; k++) nor.push(b.x, b.y, b.z);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return out;
}

export function meshPair({ solid: s, glow: g }, shadow = true) {
  const group = new THREE.Group();
  if (s) {
    const m = new THREE.Mesh(s, solid);
    m.castShadow = shadow;
    m.receiveShadow = true;
    m.frustumCulled = false;
    group.add(m);
  }
  if (g) {
    const m = new THREE.Mesh(g, glow);
    m.frustumCulled = false;
    group.add(m);
  }
  return group;
}

export const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  ico: new THREE.IcosahedronGeometry(1, 1),
  ico0: new THREE.IcosahedronGeometry(1, 0),
  ball: new THREE.IcosahedronGeometry(1, 3),
  octa: new THREE.OctahedronGeometry(1, 0),
  cone: new THREE.ConeGeometry(1, 1, 7),
  cone4: new THREE.ConeGeometry(1, 1, 4),
  tube: new THREE.CylinderGeometry(1, 1, 1, 8),
  taper: new THREE.CylinderGeometry(0.62, 1, 1, 7),
  disc: new THREE.CylinderGeometry(1, 1, 1, 14),
  ring: new THREE.TorusGeometry(1, 0.1, 6, 22),
  arc: new THREE.TorusGeometry(1, 0.13, 6, 12, Math.PI),
};
