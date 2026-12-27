// Ember Dash: the rules of the run. No DOM and no rendering here, so it can be
// tested in Node. Distances are metres, times are seconds.

export const LANE = 2.4;
export const laneX = (lane) => (lane - 1) * LANE;

const GRAVITY = 42;
const JUMP_V = 13.4;
const BLOOM_V = 21;
const ROLL_TIME = 0.72;
const BUFFER = 0.18;
const AHEAD = 230;

// How each obstacle can be beaten. `len` is its half-length along the road.
export const KINDS = {
  bramble: { len: 0.5, hits: (h) => h.y < 0.7 },
  ink: { len: 1.7, hits: (h) => h.y < 0.12 },
  beam: { len: 0.45, hits: (h) => h.rolling <= 0 && h.y < 3.1 },
  totem: { len: 0.8, hits: (h) => h.y < 3 },
  wisp: { len: 0.6, hits: (h) => h.y < 2.2 },
};
// What the runner and the shop can change. See shop.js.
export const PLAIN = {
  pull: 0,         // how far sideways sparks drift in from, without a lodestone
  mend: 50,        // sparks that bring back a lost flame
  sparks: 72,      // sparks that charge the comet
  comet: 4.5,      // how long it burns
  power: { lodestone: 9, twin: 10 },
  luck: 1,         // stretch of road between power-ups
  bell: false,     // start with a glass bell
  jar: false,      // start with the comet charged
  wind: false,     // come back once
};

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Sim {
  constructor({ seed = Date.now(), warmup = false, gear = {} } = {}) {
    this.gear = { ...PLAIN, ...gear };
    this.random = rng(seed);
    this.time = 0;
    this.s = 0;
    this.speed = 13;
    this.hero = { lane: 1, x: 0, y: 0, vy: 0, rolling: 0, grounded: true, lean: 0 };
    this.health = 3;
    this.invuln = 0;
    this.stagger = 0;
    this.charge = 0;
    this.comet = 0;
    this.sparks = 0;
    this.sinceHeal = 0;
    this.streak = 0;
    this.points = 0;
    this.power = { lodestone: 0, twin: 0, bell: 0 };
    this.over = false;
    this.warmup = warmup;
    this.obstacles = [];
    this.items = [];
    this.rows = [];
    this.events = [];
    this.nextId = 1;
    this.safe = 1;
    this.nextRow = 46;
    this.nextPower = 150;
    this.buffered = null;
    this.bufferTime = 0;
    if (!warmup) this.outfit();
  }

  outfit() {
    this.charge = this.gear.jar ? 1 : 0;
    this.power.bell = this.gear.bell ? 1 : 0;
  }

  get multiplier() {
    return Math.min(6, 1 + Math.floor(this.streak / 10)) * (this.power.twin > 0 ? 2 : 1);
  }
  get score() {
    return Math.floor(this.points);
  }
  emit(type, data = {}) {
    this.events.push({ type, ...data });
  }
  drain() {
    const e = this.events;
    this.events = [];
    return e;
  }

  endWarmup() {
    if (!this.warmup) return;
    this.warmup = false;
    this.nextRow = this.s + 62;
    this.nextPower = this.s + 170;
    this.outfit();
  }

  // ---- player input ------------------------------------------------------
  setLane(lane) {
    lane = Math.max(0, Math.min(2, lane));
    if (this.over || lane === this.hero.lane) return;
    this.emit('lane', { dir: Math.sign(lane - this.hero.lane) });
    this.hero.lane = lane;
  }
  left() { this.setLane(this.hero.lane - 1); }
  right() { this.setLane(this.hero.lane + 1); }
  jump() {
    const h = this.hero;
    if (this.over) return;
    if (!h.grounded) { this.buffered = 'jump'; this.bufferTime = BUFFER; return; }
    h.vy = JUMP_V;
    h.grounded = false;
    h.rolling = 0;
    this.emit('jump');
  }
  roll() {
    const h = this.hero;
    if (this.over) return;
    if (!h.grounded) {
      h.vy = Math.min(h.vy, -26); // dive, then roll on landing
      this.buffered = 'roll';
      this.bufferTime = 1;
      return;
    }
    h.rolling = ROLL_TIME;
    this.emit('roll');
  }
  flare() {
    if (this.over || this.comet > 0) return false;
    if (this.charge < 1 && !this.warmup) { this.emit('notready'); return false; }
    this.charge = 0;
    this.comet = this.warmup ? 1.6 : this.gear.comet;
    this.emit('comet');
    return true;
  }

  // ---- step ----------------------------------------------------------------
  update(dt) {
    if (this.over) return;
    this.time += dt;
    const h = this.hero;

    const cruise = this.warmup ? 13 : 15 + 17 * (1 - Math.exp(-this.s / 2400));
    let want = cruise;
    if (this.stagger > 0) want *= 0.62;
    if (this.comet > 0) want *= 1.65;
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * 5));
    const before = this.s;
    this.s += this.speed * dt;

    const wasComet = this.comet > 0;
    this.comet = Math.max(0, this.comet - dt);
    if (wasComet && this.comet === 0) { this.invuln = Math.max(this.invuln, 1.1); this.emit('cometend'); }
    this.invuln = Math.max(0, this.invuln - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.power.lodestone = Math.max(0, this.power.lodestone - dt);
    this.power.twin = Math.max(0, this.power.twin - dt);

    // sideways
    const tx = laneX(h.lane);
    const px = h.x;
    h.x += (tx - h.x) * (1 - Math.exp(-dt * 23));
    h.lean = (h.x - px) / Math.max(dt, 1e-4);

    // vertical
    if (!h.grounded) {
      h.vy -= GRAVITY * dt;
      h.y += h.vy * dt;
      if (h.y <= 0) {
        h.y = 0; h.vy = 0; h.grounded = true;
        this.emit('land');
      }
    }
    h.rolling = Math.max(0, h.rolling - dt);
    if (this.buffered) {
      this.bufferTime -= dt;
      if (h.grounded) {
        const b = this.buffered;
        this.buffered = null;
        b === 'jump' ? this.jump() : this.roll();
      } else if (this.bufferTime <= 0) this.buffered = null;
    }

    if (!this.warmup) {
      this.points += (this.s - before) * this.multiplier;
      while (this.nextRow < this.s + AHEAD) this.spawnRow();
    }
    this.collide(before, dt);
    this.obstacles = this.obstacles.filter((o) => o.s > this.s - 12 && !o.gone);
    this.items = this.items.filter((o) => o.s > this.s - 6 && !o.gone);
    this.rows = this.rows.filter((r) => r.s > this.s - 6);
  }

  collide(before, dt) {
    const h = this.hero;
    for (const r of this.rows) {
      if (!r.passed && r.s < this.s) {
        r.passed = true;
        this.streak++;
        if (this.streak % 10 === 0 && this.streak <= 50) this.emit('multiplier', { value: this.multiplier });
      }
    }
    for (const o of this.obstacles) {
      if (o.kind === 'wisp') o.x = laneX(o.a) + (laneX(o.b) - laneX(o.a)) * (0.5 - 0.5 * Math.cos(this.time * 2.6 + o.phase));
      if (o.broken) continue;
      const k = KINDS[o.kind];
      // Once you are level with something, clipping its side is forgiven.
      if (o.s - k.len > this.s + 0.3 || o.s + (o.kind === 'ink' ? k.len : 0) < before) continue;
      if (Math.abs(h.x - o.x) > 1.2 || !k.hits(h)) continue;
      if (this.comet > 0) {
        if (o.kind === 'ink') continue;
        o.broken = true;
        this.points += 50 * this.multiplier;
        this.emit('smash', { o });
      } else if (this.invuln <= 0) {
        o.broken = true;
        this.hurt(o);
        if (this.over) return;
      }
    }
    const magnet = this.power.lodestone > 0 || this.comet > 0;
    for (const it of this.items) {
      if (it.gone) continue;
      const drawn = magnet ? it.s - this.s < 15 : this.gear.pull && it.s - this.s < 6 && Math.abs(it.x - h.x) < this.gear.pull;
      if (it.kind === 'spark' && drawn && it.s > this.s - 2) {
        const k = 1 - Math.exp(-dt * 11);
        it.x += (h.x - it.x) * k;
        it.y += (h.y + 0.8 - it.y) * k;
        it.s += (this.s + 0.4 - it.s) * k;
      }
      if (it.s > this.s + 0.8 || it.s < before - 0.8 || Math.abs(it.x - h.x) > 1.2) continue;
      if (it.kind === 'bloom') {
        if (h.y < 0.9 && !it.used) {
          it.used = true;
          h.vy = BLOOM_V; h.grounded = false; h.rolling = 0;
          this.buffered = null;
          this.emit('bloom', { it });
        }
        continue;
      }
      if (Math.abs(it.y - (h.y + 0.8)) > 1.35) continue;
      it.gone = true;
      if (it.kind === 'spark') {
        this.sparks++;
        this.points += 10 * this.multiplier;
        if (this.comet <= 0) {
          const was = this.charge;
          this.charge = Math.min(1, this.charge + 1 / this.gear.sparks);
          if (was < 1 && this.charge >= 1) this.emit('charged');
        }
        if (this.health < 3 && ++this.sinceHeal >= this.gear.mend) this.heal();
        this.emit('spark', { it });
      } else {
        if (it.kind === 'kindling') this.heal();
        else this.power[it.kind] = this.gear.power[it.kind] ?? 1;
        this.emit('power', { kind: it.kind, it });
      }
    }
  }

  heal() {
    this.sinceHeal = 0;
    if (this.health < 3) { this.health++; this.emit('heal'); }
  }
  hurt(o) {
    this.streak = 0;
    this.invuln = 1.7;
    this.stagger = 0.7;
    if (this.power.bell) { this.power.bell = 0; this.emit('bellbreak', { o }); return; }
    this.health--;
    this.sinceHeal = 0;
    this.emit('hurt', { o });
    if (this.health > 0) return;
    if (this.gear.wind) {
      this.gear.wind = false;
      this.health = 2;
      this.invuln = 2.6;
      this.emit('wind');
    } else { this.over = true; this.emit('over'); }
  }

  // ---- road generation -----------------------------------------------------
  // Every row has one safe lane, never more than one lane from the last row's.
  // It is either clear or holds something that a single jump or roll beats.
  pick(list) {
    let total = 0;
    for (const [, w] of list) total += w;
    let r = this.random() * total;
    for (const [v, w] of list) if ((r -= w) <= 0) return v;
    return list[0][0];
  }
  put(kind, lane, s, extra = {}) {
    this.obstacles.push({ id: this.nextId++, kind, lane, x: laneX(lane), s, ...extra });
  }
  item(kind, lane, s, y = 0.8, extra = {}) {
    this.items.push({ id: this.nextId++, kind, x: laneX(lane), y, s, ...extra });
  }

  spawnRow() {
    const R = this.random;
    const s = this.nextRow;
    const hard = Math.min(1, s / 2600);
    const pace = 15 + 17 * (1 - Math.exp(-s / 2400));
    const gap = pace * (1.3 - 0.42 * hard) + 3;
    const from = this.safe;
    if (R() < 0.62) {
      const options = [from - 1, from + 1].filter((l) => l >= 0 && l <= 2);
      this.safe = options[Math.floor(R() * options.length)];
    }
    const safe = this.safe;
    const others = [0, 1, 2].filter((l) => l !== safe);
    const type = this.pick([
      ['scatter', 5], ['wall', 1.5 + 3 * hard], ['bramble', 2], ['beam', 2],
      ['wisp', s > 500 ? 1.6 : 0], ['bloom', s > 250 ? 1.1 : 0],
    ]);
    let action = null;
    let height = 0;

    if (type === 'bloom') {
      const air = (2 * BLOOM_V) / GRAVITY;
      const apex = s + pace * air * 0.5;
      this.item('bloom', safe, s, 0);
      others.forEach((l) => this.put('totem', l, apex));
      this.put('bramble', safe, apex);
      for (let i = 1; i < 9; i++) {
        const t = (air * i) / 9;
        this.item('spark', safe, s + pace * t, 0.8 + BLOOM_V * t - (GRAVITY * t * t) / 2);
      }
      this.rows.push({ s, safe, action: null }, { s: apex, safe, action: 'jump' });
      this.nextRow = s + pace * air + gap;
      return;
    }
    if (type === 'wisp') {
      this.put('wisp', others[0], s, { a: others[0], b: others[1], phase: R() * 6.28 });
      if (others[1] - others[0] === 2) action = 'jump-or-clear'; // it sweeps through the middle
    } else if (type === 'bramble' || type === 'beam') {
      [0, 1, 2].forEach((l) => this.put(type, l, s));
      action = type === 'bramble' ? 'jump' : 'roll';
    } else {
      const threshold = type === 'wall' ? 1 : 0.68;
      for (const l of others) if (R() < threshold) this.put(this.pick([['totem', 4], ['bramble', 1.4], ['beam', 1.4], ['ink', 1.6]]), l, s);
      if (R() < 0.16 + 0.34 * hard) {
        const k = this.pick([['bramble', 2], ['beam', 2], ['ink', 1.6]]);
        this.put(k, safe, s);
        action = k === 'beam' ? 'roll' : 'jump';
      }
    }
    // A wisp that crosses the middle would cut through a safe middle lane.
    if (action === 'jump-or-clear') {
      this.obstacles.pop();
      others.forEach((l) => this.put('totem', l, s));
      action = null;
    }
    this.rows.push({ s, safe, action });

    // Sparks trace the good line, arcing over anything that wants a jump.
    if (R() < 0.8) {
      const n = 7;
      const arc = action === 'jump';
      const span = arc ? pace * 0.62 : gap * 0.5;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        height = arc ? 0.8 + 4 * 1.9 * u * (1 - u) : action === 'roll' ? 0.55 : 0.8;
        this.item('spark', safe, s + (u - 0.5) * span, height);
      }
    } else if (s > this.nextPower && !action) {
      const kind = this.health < 3 && R() < 0.6 ? 'kindling' : this.pick([['lodestone', 3], ['twin', 3], ['bell', 2.4]]);
      this.item(kind, safe, s, 1);
      this.nextPower = s + (210 + R() * 120) * this.gear.luck;
    }
    this.nextRow = s + gap * (0.95 + R() * 0.35);
  }
}
