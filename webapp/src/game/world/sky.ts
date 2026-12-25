import { BRAND, type TimePreset } from '../brand';
import { clamp, lerp, lerpColor } from '../math';

export interface SkySample {
  topColor: string;
  horizonColor: string;
  fogColor: string;
  sunColor: string;
  sunIntensity: number;
  sunDir: { x: number; y: number; z: number };
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  ambient: number;
  nightFactor: number;
}

type Keyframe = { hour: number; p: (typeof BRAND.skyPalette)[keyof typeof BRAND.skyPalette] };

const KEYS: Keyframe[] = [
  { hour: 0, p: BRAND.skyPalette.night },
  { hour: 5.0, p: BRAND.skyPalette.night },
  { hour: 6.5, p: BRAND.skyPalette.dusk },
  { hour: 8.0, p: BRAND.skyPalette.golden },
  { hour: 10.5, p: BRAND.skyPalette.day },
  { hour: 15.5, p: BRAND.skyPalette.day },
  { hour: 16.5, p: BRAND.skyPalette.golden },
  { hour: 18.2, p: BRAND.skyPalette.sunset },
  { hour: 19.6, p: BRAND.skyPalette.dusk },
  { hour: 21.0, p: BRAND.skyPalette.night },
  { hour: 24.0, p: BRAND.skyPalette.night },
];

export function resolveEffectiveHour(rawHour: number, preset: TimePreset): number {
  if (preset === 'day') return 12.5;
  if (preset === 'sunset') return 18.0;
  if (preset === 'night') return 22.5;
  return ((rawHour % 24) + 24) % 24;
}

export function sampleSky(rawHour: number, preset: TimePreset = 'auto'): SkySample {
  const h = resolveEffectiveHour(rawHour, preset);

  let a = KEYS[0];
  let b = KEYS[KEYS.length - 1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (h >= KEYS[i].hour && h <= KEYS[i + 1].hour) {
      a = KEYS[i];
      b = KEYS[i + 1];
      break;
    }
  }
  const span = b.hour - a.hour || 1;
  const t = clamp((h - a.hour) / span, 0, 1);

  // Sun arc: rises east (+X) at 6:00, zenith around 12:30, sets west (-X) at 19:00
  const sunAngle = ((h - 6) / 13) * Math.PI; // 0 at 6am, PI/2 at 12:30, PI at 7pm
  const elevation = Math.sin(sunAngle);
  const sunX = Math.cos(sunAngle);
  const sunZ = 0.38;
  const isNight = elevation < -0.05;
  const dirY = isNight ? Math.max(0.35, -elevation * 0.8) : Math.max(0.14, elevation);
  const dirLen = Math.hypot(sunX, dirY, sunZ) || 1;

  return {
    topColor: lerpColor(a.p.top, b.p.top, t),
    horizonColor: lerpColor(a.p.horizon, b.p.horizon, t),
    fogColor: lerpColor(a.p.fog, b.p.fog, t),
    sunColor: lerpColor(a.p.sunColor, b.p.sunColor, t),
    sunIntensity: lerp(a.p.sunIntensity, b.p.sunIntensity, t),
    sunDir: { x: (isNight ? -sunX : sunX) / dirLen, y: dirY / dirLen, z: sunZ / dirLen },
    hemiSky: lerpColor(a.p.hemiSky, b.p.hemiSky, t),
    hemiGround: lerpColor(a.p.hemiGround, b.p.hemiGround, t),
    hemiIntensity: lerp(a.p.hemiIntensity, b.p.hemiIntensity, t),
    ambient: lerp(a.p.ambient, b.p.ambient, t),
    nightFactor: lerp(a.p.nightFactor, b.p.nightFactor, t),
  };
}
