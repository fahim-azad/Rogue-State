export function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function lerpAngle(a: number, b: number, t: number): number {
  return a + wrapAngle(b - a) * t;
}

export function dist2(ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax;
  const dz = bz - az;
  return dx * dx + dz * dz;
}

export function dist(ax: number, az: number, bx: number, bz: number): number {
  return Math.hypot(bx - ax, bz - az);
}

/** Deterministic PRNG (Mulberry32) */
export function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const to = (v: number) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

export function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return rgbToHex(lerp(ar, br, t), lerp(ag, bg, t), lerp(ab, bb, t));
}

export function formatMoney(n: number): string {
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
}

export function formatClock(hours: number): string {
  const hNorm = ((hours % 24) + 24) % 24;
  const h = Math.floor(hNorm);
  const m = Math.floor((hNorm - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatTimeMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

/** Distance from point (px,pz) to line segment (ax,az)-(bx,bz), returning closest point too */
export function pointToSegmentDistSq(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): { distSq: number; cx: number; cz: number; t: number } {
  const abx = bx - ax;
  const abz = bz - az;
  const lenSq = abx * abx + abz * abz;
  let t = 0;
  if (lenSq > 1e-8) {
    t = clamp(((px - ax) * abx + (pz - az) * abz) / lenSq, 0, 1);
  }
  const cx = ax + abx * t;
  const cz = az + abz * t;
  const dx = px - cx;
  const dz = pz - cz;
  return { distSq: dx * dx + dz * dz, cx, cz, t };
}

/** Circle vs AABB overlap pushout vector */
export function pushCircleOutOfAABB(
  cx: number,
  cz: number,
  radius: number,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
): { hit: boolean; dx: number; dz: number } {
  const closestX = clamp(cx, minX, maxX);
  const closestZ = clamp(cz, minZ, maxZ);
  const vx = cx - closestX;
  const vz = cz - closestZ;
  const dSq = vx * vx + vz * vz;
  if (dSq >= radius * radius) {
    return { hit: false, dx: 0, dz: 0 };
  }
  if (dSq > 1e-6) {
    const d = Math.sqrt(dSq);
    const push = radius - d;
    return { hit: true, dx: (vx / d) * push, dz: (vz / d) * push };
  }
  // Center is inside box — push out nearest face
  const dLeft = cx - minX;
  const dRight = maxX - cx;
  const dTop = cz - minZ;
  const dBottom = maxZ - cz;
  const minD = Math.min(dLeft, dRight, dTop, dBottom);
  if (minD === dLeft) return { hit: true, dx: -(dLeft + radius), dz: 0 };
  if (minD === dRight) return { hit: true, dx: dRight + radius, dz: 0 };
  if (minD === dTop) return { hit: true, dx: 0, dz: -(dTop + radius) };
  return { hit: true, dx: 0, dz: dBottom + radius };
}

/**
 * 2D slab ray-vs-AABB occlusion test against solid buildings/containers (ignores low props).
 * Returns closest normalized hit t in [0, 1] or null if line segment is clear.
 */
export function raycastColliders2D(
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  colliders: ReadonlyArray<{ minX: number; maxX: number; minZ: number; maxZ: number; kind?: string }>,
): { t: number; x: number; z: number } | null {
  const dx = x2 - x1;
  const dz = z2 - z1;
  let bestT = Infinity;

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (c.kind === 'prop') continue;
    let tMin = 0;
    let tMax = 1;

    if (Math.abs(dx) < 1e-8) {
      if (x1 < c.minX || x1 > c.maxX) continue;
    } else {
      const inv = 1 / dx;
      let tx1 = (c.minX - x1) * inv;
      let tx2 = (c.maxX - x1) * inv;
      if (tx1 > tx2) { const tmp = tx1; tx1 = tx2; tx2 = tmp; }
      tMin = Math.max(tMin, tx1);
      tMax = Math.min(tMax, tx2);
      if (tMin > tMax) continue;
    }

    if (Math.abs(dz) < 1e-8) {
      if (z1 < c.minZ || z1 > c.maxZ) continue;
    } else {
      const inv = 1 / dz;
      let tz1 = (c.minZ - z1) * inv;
      let tz2 = (c.maxZ - z1) * inv;
      if (tz1 > tz2) { const tmp = tz1; tz1 = tz2; tz2 = tmp; }
      tMin = Math.max(tMin, tz1);
      tMax = Math.min(tMax, tz2);
      if (tMin > tMax) continue;
    }

    if (tMin >= 0 && tMin < bestT) {
      bestT = tMin;
    }
  }

  if (bestT <= 1) {
    return { t: bestT, x: x1 + dx * bestT, z: z1 + dz * bestT };
  }
  return null;
}

export function hasLineOfSight2D(
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  colliders: ReadonlyArray<{ minX: number; maxX: number; minZ: number; maxZ: number; kind?: string }>,
): boolean {
  return raycastColliders2D(x1, z1, x2, z2, colliders) === null;
}
