// Obstacles and pick-ups. Everything that hurts is made of, or stained by, ink.
import { bake, G } from './gfx.js';
import { rng } from '../sim.js';

const INK = '#1a1030', INK2 = '#3a2560', STONE = '#e9d9c4', STONE2 = '#b79f94', EYE = '#e8fff4';
const PINK = '#ff4d7d', TEAL = '#4df0d0';

const eyes = (x, y, z, s = 1, tilt = 0.35, boost = 1.6) => [-1, 1].map((k) => [G.ball, EYE, { p: [x + k * 0.2 * s, y, z], s: [0.11 * s, 0.15 * s, 0.05], r: [0, 0, k * tilt], boost }]);
// Small glowing arrows that say how to get past: up to jump, down to roll.
const arrow = (x, y, z, dir, colour) => [-1, 1].map((k) => [G.box, colour, { p: [x + k * 0.13, y, z], s: [0.34, 0.09, 0.04], r: [0, 0, -k * dir * 0.75], boost: 1.7 }]);

export const obstacles = {
  bramble() {
    const r = rng(5), s = [], g = [];
    for (let i = 0; i < 7; i++) {
      const x = -0.95 + i * 0.31, h = 0.55 + r() * 0.35;
      s.push([G.arc, INK, { p: [x, 0, (r() - 0.5) * 0.4], s: [0.42, h, 0.9], r: [0, r() * 1.2 - 0.6, (r() - 0.5) * 0.3], top: '#7c2f73' }]);
      for (let k = 0; k < 3; k++) {
        const a = 0.5 + r() * 2.1;
        s.push([G.cone4, '#5a2560', { p: [x + Math.cos(a) * 0.44, Math.sin(a) * h, (r() - 0.5) * 0.3], s: [0.06, 0.26, 0.06], r: [(r() - 0.5) * 1, 0, a - Math.PI / 2], top: PINK }]);
      }
      if (i % 2) g.push([G.ico0, PINK, { p: [x, h + 0.02, 0.2], s: 0.085, boost: 1.8 }]);
    }
    g.push(...arrow(0, 0.42, 0.42, 1, TEAL));
    return { solid: bake(s, r), glow: bake(g, r) };
  },
  ink() {
    const r = rng(9), s = [], g = [];
    for (const [x, z, a, b] of [[0, 0, 1.05, 1.45], [-0.35, 0.9, 0.7, 0.75], [0.4, -0.95, 0.68, 0.7], [0.5, 0.7, 0.5, 0.6]]) {
      g.push([G.disc, '#a75cff', { p: [x, 0.012, z], s: [a + 0.07, 0.02, b + 0.07], boost: 1.1 }]);
      s.push([G.disc, INK, { p: [x, 0.03, z], s: [a, 0.03, b] }]);
    }
    s.push([G.ico, INK2, { p: [-0.35, 0.03, 0.3], s: [0.3, 0.2, 0.3] }], [G.ico, INK2, { p: [0.45, 0.03, -0.6], s: [0.2, 0.14, 0.2] }]);
    g.push(...eyes(-0.35, 0.17, 0.52, 0.55, -0.2), ...eyes(0.45, 0.12, -0.44, 0.4, 0.2));
    return { solid: bake(s, r), glow: bake(g, r) };
  },
  beam() {
    const r = rng(12), s = [], g = [];
    for (const k of [-1, 1]) s.push([G.taper, STONE2, { p: [k * 1.12, 1.6, 0], s: [0.15, 3.2, 0.2], top: STONE, j: 0.08 }]);
    s.push([G.box, STONE, { p: [0, 1.85, 0], s: [2.5, 1.15, 0.5], j: 0.05, top: '#fff1dc' }]);
    s.push([G.box, INK, { p: [0, 2.95, 0], s: [2.6, 0.95, 0.42], j: 0.12, top: INK2 }]);
    for (let i = 0; i < 7; i++) s.push([G.cone4, INK, { p: [-1.05 + i * 0.35, 2.42 - r() * 0.15, 0.24], s: [0.13, 0.45 + r() * 0.35, 0.08], r: [Math.PI, 0, 0] }]);
    g.push(...eyes(0, 2.95, 0.26, 1.25, 0.4), ...arrow(-0.62, 1.7, 0.28, -1, PINK), ...arrow(0, 1.7, 0.28, -1, PINK), ...arrow(0.62, 1.7, 0.28, -1, PINK));
    return { solid: bake(s, r), glow: bake(g, r) };
  },
  totem() {
    const r = rng(21), s = [], g = [];
    const layers = [[0.55, 1.05, 1.1], [1.55, 0.95, 0.95], [2.5, 1.02, 0.9]];
    layers.forEach(([y, w, h], i) => s.push([G.box, i % 2 ? STONE : STONE2, { p: [0, y, 0], s: [w * 1.95, h, w * 1.5], r: [0, (r() - 0.5) * 0.22, 0], j: 0.09, top: i % 2 ? '#fff1dc' : STONE }]));
    s.push([G.ico, INK, { p: [0, 3.05, 0], s: [1.08, 0.42, 0.85], j: 0.12, top: INK2 }]);
    for (let i = 0; i < 6; i++) s.push([G.cone4, INK, { p: [-0.85 + i * 0.34, 2.72 - r() * 0.2, 0.74], s: [0.16, 0.7 + r() * 0.7, 0.1], r: [Math.PI, 0, 0] }]);
    s.push([G.box, INK, { p: [0, 1.28, 0.76], s: [0.9, 0.16, 0.08] }], [G.box, INK, { p: [0, 0.42, 0.82], s: [0.5, 0.3, 0.06] }]);
    g.push(...eyes(0, 1.68, 0.77, 1.7, 0.45));
    return { solid: bake(s, r), glow: bake(g, r) };
  },
  wisp() {
    const r = rng(33), s = [], g = [];
    s.push([G.ball, INK, { p: [0, 1.25, 0], s: [0.82, 0.72, 0.72], top: '#5b3a9a' }]);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.28;
      s.push([G.cone, INK2, { p: [Math.cos(a) * 0.5, 0.52, Math.sin(a) * 0.45], s: [0.13, 0.95, 0.13], r: [Math.PI + Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25], top: INK }]);
    }
    g.push(...eyes(0, 1.3, 0.68, 1.6, -0.25), [G.ring, '#a75cff', { p: [0, 0.95, 0], s: [0.78, 0.68, 0.6], r: [Math.PI / 2, 0, 0], boost: 1.6 }]);
    return { solid: bake(s, r), glow: bake(g, r) };
  },
};

export const items = {
  bloom() {
    const s = [], g = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283;
      s.push([G.ball, '#ff7aa2', { p: [Math.cos(a) * 0.72, 0.13, Math.sin(a) * 0.72], s: [0.46, 0.07, 0.24], r: [0, -a, 0.24], top: '#ffe1ea' }]);
    }
    g.push([G.ball, '#ffe27a', { p: [0, 0.16, 0], s: [0.42, 0.16, 0.42], boost: 1.5 }], [G.ring, '#ffb0c8', { p: [0, 0.06, 0], s: [1.12, 1.12, 0.4], r: [Math.PI / 2, 0, 0], boost: 1.5 }]);
    return { solid: bake(s), glow: bake(g) };
  },
  lodestone() {
    const s = [], g = [[G.octa, '#59d8ff', { s: [0.26, 0.4, 0.26], boost: 1.7 }]];
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; s.push([G.ico0, '#5d6d8c', { p: [Math.cos(a) * 0.56, Math.sin(a * 2) * 0.09, Math.sin(a) * 0.56], s: 0.14, top: '#cfe6ff' }]); }
    return { solid: bake(s), glow: bake(g) };
  },
  twin() {
    const g = [];
    for (const k of [-1, 1]) g.push([G.ball, '#ff6a2b', { p: [k * 0.24, -0.1, 0], s: [0.24, 0.26, 0.24], boost: 1.5 }], [G.cone, '#ff8a35', { p: [k * 0.24, 0.24, 0], s: [0.2, 0.6, 0.2], r: [0, 0, k * 0.2], top: '#fff0a8', boost: 1.6 }]);
    return { glow: bake(g) };
  },
  bell() {
    return {
      solid: bake([[G.taper, '#7fe0c4', { p: [0, 0, 0], s: [0.46, 0.62, 0.46], top: '#e9fff8' }], [G.disc, '#d9fff2', { p: [0, -0.32, 0], s: [0.54, 0.09, 0.54] }], [G.ring, '#d9fff2', { p: [0, 0.42, 0], s: 0.13 }]]),
      glow: bake([[G.ball, '#fff3b0', { p: [0, -0.42, 0], s: 0.13, boost: 1.8 }]]),
    };
  },
  kindling() {
    const s = [];
    for (let i = 0; i < 5; i++) s.push([G.tube, '#8a5236', { p: [(i - 2) * 0.1, -0.2, (i % 2) * 0.12], s: [0.065, 0.85, 0.065], r: [0.2, 0, (i - 2) * 0.3], top: '#d99a63' }]);
    return { solid: bake(s), glow: bake([[G.cone, '#ff5a2a', { p: [0, 0.3, 0.05], s: [0.24, 0.62, 0.24], top: '#ffe98a', boost: 1.7 }]]) };
  },
};
export const sparkGeometry = () => bake([[G.octa, '#ffb52e', { s: [0.2, 0.33, 0.2], top: '#fff6c9', boost: 1.75 }]]);
