import * as THREE from 'three';
import { createRng } from '../game/math';
import { fbm2D } from '../game/world/noise';

const facadeCache = new Map<string, { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture }>();
const bumpCache = new Map<string, THREE.CanvasTexture>();
const radialCache = new Map<string, THREE.CanvasTexture>();

export function disposeTextureCaches(): void {
  for (const entry of facadeCache.values()) {
    entry.map.dispose();
    entry.emissiveMap.dispose();
  }
  facadeCache.clear();
  for (const tex of bumpCache.values()) tex.dispose();
  bumpCache.clear();
  for (const tex of radialCache.values()) tex.dispose();
  radialCache.clear();
}

/**
 * Paired diffuse + night-emissive window facade textures, tiled in world metres on building meshes.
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

  dctx.fillStyle = baseColor;
  dctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  for (let i = 0; i < 60; i++) {
    const x = rng() * w;
    const y = rng() * h;
    dctx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    dctx.fillRect(x, y, 4 + rng() * 14, 2 + rng() * 8);
  }

  if (style === 'container') {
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
    dctx.fillStyle = '#5c6269';
    dctx.fillRect(36, 76, 56, 52);
    for (let y = 82; y < 128; y += 8) {
      dctx.fillStyle = 'rgba(0,0,0,0.25)';
      dctx.fillRect(36, y, 56, 2);
    }
  } else {
    const cols = style === 'tower' ? 4 : style === 'house' ? 2 : 3;
    const rows = style === 'tower' ? 4 : style === 'house' ? 2 : 3;
    const padX = w / cols;
    const padY = h / rows;
    const ww = padX * (style === 'tower' ? 0.62 : 0.48);
    const wh = padY * (style === 'tower' ? 0.56 : 0.46);

    for (let r = 0; r < rows; r++) {
      dctx.fillStyle = 'rgba(0,0,0,0.09)';
      dctx.fillRect(0, r * padY, w, 2);
      for (let c = 0; c < cols; c++) {
        const wx = c * padX + (padX - ww) * 0.5;
        const wy = r * padY + (padY - wh) * 0.5;
        dctx.fillStyle = style === 'tower' ? '#253c54' : '#354556';
        dctx.fillRect(wx - 1, wy - 1, ww + 2, wh + 2);
        dctx.fillStyle = style === 'tower' ? '#88b4d8' : '#638099';
        dctx.fillRect(wx, wy, ww, wh);
        dctx.fillStyle = 'rgba(255,255,255,0.2)';
        dctx.fillRect(wx, wy, ww * 0.4, wh * 0.45);

        const litChance = style === 'tower' ? 0.42 : style === 'house' ? 0.55 : 0.36;
        if (rng() < litChance) {
          const warm = rng() < 0.78 ? '#ffd68a' : '#9ee0ff';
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

export function drawSignCanvas(canvas: HTMLCanvasElement, text: string, bg: string, fg: string): void {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);
  ctx.fillStyle = fg;
  ctx.font = 'bold 56px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
}

export function createSignTexture(text: string, bg: string, fg: string): {
  tex: THREE.CanvasTexture;
  redraw: () => void;
} {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  drawSignCanvas(c, text, bg, fg);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return {
    tex,
    redraw: () => {
      drawSignCanvas(c, text, bg, fg);
      tex.needsUpdate = true;
    },
  };
}

export function createAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#53565e';
  ctx.fillRect(0, 0, 128, 128);
  const rng = createRng(555);
  for (let i = 0; i < 950; i++) {
    const shade = 70 + Math.floor(rng() * 34);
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

/** Detailed concrete paving slab footpath texture with subtle joint lines & warm grit */
export function createFootpathTexture(): THREE.CanvasTexture {
  const key = 'footpath_slabs';
  const existing = bumpCache.get(key);
  if (existing) return existing;

  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#cfc8bb';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(771);
  // Subtle paving slab tiles (4x4 grid)
  const tile = size / 4;
  for (let ty = 0; ty < 4; ty++) {
    for (let tx = 0; tx < 4; tx++) {
      const shade = Math.round((rng() - 0.5) * 14);
      ctx.fillStyle = `rgb(${205 + shade},${198 + shade},${184 + shade})`;
      ctx.fillRect(tx * tile + 2, ty * tile + 2, tile - 4, tile - 4);
      ctx.strokeStyle = 'rgba(92,86,76,0.34)';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx * tile + 1, ty * tile + 1, tile - 2, tile - 2);
    }
  }
  for (let i = 0; i < 650; i++) {
    const shade = 160 + Math.floor(rng() * 55);
    ctx.fillStyle = `rgba(${shade},${shade - 4},${shade - 10},0.28)`;
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  bumpCache.set(key, tex);
  return tex;
}

/** Wet puddle roughness texture inspired by code-to-video-cpp #503 */
export function createAsphaltRoughnessTexture(): THREE.CanvasTexture {
  const key = 'asphalt_roughness_puddle';
  const existing = bumpCache.get(key);
  if (existing) return existing;

  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const n = fbm2D(Math.cos(u) * 2.4 + 3.1, Math.sin(v) * 2.4 - 1.7, 3);
      // Darker = glossier puddle streaks; brighter = dry matte aggregate
      const puddle = n > 0.14 ? 0.25 : 0.78 + n * 0.18;
      const val = Math.max(0, Math.min(255, Math.round(puddle * 255)));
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
  tex.repeat.set(22, 22);
  bumpCache.set(key, tex);
  return tex;
}

/** Seamless radial soft-glow texture for streetlamp sodium pools & car light pools */
export function createRadialGlowTexture(key: string, innerRgba: string, midRgba: string): THREE.CanvasTexture {
  const existing = radialCache.get(key);
  if (existing) return existing;

  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.45, midRgba);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  radialCache.set(key, tex);
  return tex;
}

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
