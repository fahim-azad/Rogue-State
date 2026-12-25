import * as THREE from 'three';
import { createRng } from '../game/math';
import { fbm2D } from '../game/world/noise';

const facadeCache = new Map<string, { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture }>();

/**
 * Generate paired diffuse + night-emissive window facade textures procedurally.
 * Cached by (style, color, seedBucket) so draw calls and memory stay crisp.
 */
export function getFacadeTextures(
  baseColor: string,
  style: 'tower' | 'shop' | 'stucco' | 'house' | 'warehouse' | 'container' | 'special',
  seed: number,
): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const bucket = seed % 5;
  const key = `${style}_${baseColor}_${bucket}`;
  const cached = facadeCache.get(key);
  if (cached) return cached;

  const w = 128;
  const h = 128;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = w;
  diffCanvas.height = h;
  const dctx = diffCanvas.getContext('2d')!;

  const emCanvas = document.createElement('canvas');
  emCanvas.width = w;
  emCanvas.height = h;
  const ectx = emCanvas.getContext('2d')!;

  const rng = createRng(1000 + bucket * 77 + style.length * 13);

  // Base fill
  dctx.fillStyle = baseColor;
  dctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Subtle vertical weathering / stucco texture
  for (let i = 0; i < 60; i++) {
    const x = rng() * w;
    const y = rng() * h;
    dctx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    dctx.fillRect(x, y, 4 + rng() * 14, 2 + rng() * 8);
  }

  if (style === 'container') {
    // Corrugated steel ridges
    for (let x = 0; x < w; x += 8) {
      dctx.fillStyle = 'rgba(0,0,0,0.16)';
      dctx.fillRect(x, 0, 2, h);
      dctx.fillStyle = 'rgba(255,255,255,0.09)';
      dctx.fillRect(x + 2, 0, 2, h);
    }
    dctx.strokeStyle = 'rgba(0,0,0,0.28)';
    dctx.lineWidth = 4;
    dctx.strokeRect(2, 2, w - 4, h - 4);
  } else if (style === 'warehouse') {
    // Horizontal siding + upper clerestory strip
    for (let y = 0; y < h; y += 16) {
      dctx.fillStyle = 'rgba(0,0,0,0.08)';
      dctx.fillRect(0, y, w, 2);
    }
    for (let c = 0; c < 4; c++) {
      const wx = 10 + c * 29;
      dctx.fillStyle = '#36414f';
      dctx.fillRect(wx, 18, 20, 14);
      if (rng() < 0.45) {
        ectx.fillStyle = '#ffd58a';
        ectx.fillRect(wx, 18, 20, 14);
      }
    }
    // Roll-up bay door hint
    dctx.fillStyle = '#5c6269';
    dctx.fillRect(36, 76, 56, 52);
    for (let y = 82; y < 128; y += 8) {
      dctx.fillStyle = 'rgba(0,0,0,0.25)';
      dctx.fillRect(36, y, 56, 2);
    }
  } else {
    const cols = style === 'tower' ? 4 : style === 'house' ? 2 : 3;
    const rows = style === 'tower' ? 6 : style === 'house' ? 2 : 3;
    const padX = w / cols;
    const padY = h / rows;
    const ww = padX * (style === 'tower' ? 0.62 : 0.48);
    const wh = padY * (style === 'tower' ? 0.56 : 0.46);

    for (let r = 0; r < rows; r++) {
      // Floor band trim
      dctx.fillStyle = 'rgba(0,0,0,0.09)';
      dctx.fillRect(0, r * padY, w, 2);
      for (let c = 0; c < cols; c++) {
        const wx = c * padX + (padX - ww) * 0.5;
        const wy = r * padY + (padY - wh) * 0.5;
        // Window frame & glass
        dctx.fillStyle = style === 'tower' ? '#253c54' : '#354556';
        dctx.fillRect(wx - 1, wy - 1, ww + 2, wh + 2);
        dctx.fillStyle = style === 'tower' ? '#88b4d8' : '#638099';
        dctx.fillRect(wx, wy, ww, wh);
        // Diagonal glint
        dctx.fillStyle = 'rgba(255,255,255,0.2)';
        dctx.fillRect(wx, wy, ww * 0.4, wh * 0.45);

        // Random lit windows at night!
        const litChance = style === 'tower' ? 0.42 : style === 'house' ? 0.55 : 0.36;
        if (rng() < litChance) {
          const warm = rng() < 0.78 ? '#ffd68a' : '#bfe3ff';
          ectx.fillStyle = warm;
          ectx.fillRect(wx, wy, ww, wh);
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;

  const entry = { map, emissiveMap };
  facadeCache.set(key, entry);
  return entry;
}

export function createSignTexture(text: string, bg: string, fg: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = fg;
  ctx.font = 'bold 56px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#575a60';
  ctx.fillRect(0, 0, 128, 128);
  const rng = createRng(555);
  for (let i = 0; i < 900; i++) {
    const shade = 75 + Math.floor(rng() * 34);
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
    ctx.fillRect(rng() * 128, rng() * 128, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  return tex;
}

const bumpCache = new Map<string, THREE.CanvasTexture>();

/** Generate a seamless-feeling procedural fBm noise bump map for tactile surface relief */
export function createNoiseBumpTexture(
  key: string,
  freq = 0.08,
  octaves = 3,
  repeat = 12,
): THREE.CanvasTexture {
  const cacheKey = `${key}_${freq}_${octaves}_${repeat}`;
  const existing = bumpCache.get(cacheKey);
  if (existing) return existing;

  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const seed = key.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 13, 0) * 0.17;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Blend periodically across edges so tiling has no harsh seams
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const n = fbm2D(
        Math.cos(u) * freq * 18 + Math.sin(u) * freq * 6 + seed,
        Math.cos(v) * freq * 18 + Math.sin(v) * freq * 6 - seed * 0.7,
        octaves,
      );
      const val = Math.max(0, Math.min(255, Math.round(128 + n * 110)));
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  bumpCache.set(cacheKey, tex);
  return tex;
}
