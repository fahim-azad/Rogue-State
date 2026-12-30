import { drawNorthgate } from '../game/data/northgate';
import { drawVista } from '../game/data/vista';
import {drawRail} from '../game/data/railLine';
import { drawMercado } from '../game/data/mercado';
import { drawDowntown } from '../game/data/downtown';
import { drawGrand } from '../game/data/grand';
import { drawHarbor } from '../game/data/harbor';
import { useEffect, useRef } from 'react';
import { BRAND } from '../game/brand';
import {
  BLOCK_SIZE,
  BRIDGE_ZS,
  CITY_HALF,
  GRID_BLOCKS,
  RIVER_HALF_WIDTH,
  ROAD_COORDS,
  WATER_EDGES,
  getBlockBounds,
  getRiverCenterX,
  getSpecialLotAt,
} from '../game/data/city';
import type { HudSnapshot } from '../game/types';

interface RadarProps {
  hud: HudSnapshot;
  isMobile: boolean;
}

// Static map layer prerendered ONCE in world coordinates (was: full redraw every 50ms HUD tick).
let staticRadarLayer: HTMLCanvasElement | null = null;
function getStaticRadarLayer(): HTMLCanvasElement {
  if (staticRadarLayer) return staticRadarLayer;
  const R = 1.0; // px per world meter
  const W = 2800;
  const H = 2050; // covers x[-1050,1750], z[-1050,1000]
  const c = document.createElement('canvas');
  c.width = Math.round(W * R);
  c.height = Math.round(H * R);
  const ctx = c.getContext('2d')!;
  ctx.setTransform(R, 0, 0, R, 1050 * R, 1050 * R);

  // Sea & Harbor water + winding Palmera River!
  ctx.fillStyle = BRAND.colors.hudRadarWater;
  ctx.fillRect(-1000, WATER_EDGES.seaStartZ, 2600, 700);
  ctx.fillRect(-1000, -1000, 1000 + WATER_EDGES.harborEdgeX, 2000);
  drawHarbor(ctx, 0, 0, 1);
  ctx.strokeStyle = BRAND.colors.hudRadarWater;
  ctx.lineWidth = RIVER_HALF_WIDTH * 2;
  ctx.beginPath();
  for (let rz = -560; rz <= WATER_EDGES.seaStartZ + 10; rz += 24) {
    const rx = getRiverCenterX(rz);
    if (rz === -560) ctx.moveTo(rx, rz);
    else ctx.lineTo(rx, rz);
  }
  ctx.stroke();

  // 3 River bridges
  ctx.fillStyle = '#8b929d';
  for (const bz of BRIDGE_ZS) {
    const rx = getRiverCenterX(bz);
    ctx.fillRect(rx - 40, bz - 8, 80, 16);
  }

  // Sand beach
  ctx.fillStyle = '#807558';
  ctx.fillRect(-CITY_HALF - 16, WATER_EDGES.beachStartZ, CITY_HALF * 2 + 80, WATER_EDGES.seaStartZ - WATER_EDGES.beachStartZ);

  // Roads slab
  ctx.fillStyle = BRAND.colors.hudRadarRoad;
  ctx.fillRect(-CITY_HALF, -CITY_HALF, CITY_HALF * 2, CITY_HALF * 2);

  // Blocks + green park
  for (let bz = 0; bz < GRID_BLOCKS; bz++) {
    for (let bx = 0; bx < GRID_BLOCKS; bx++) {
      const b = getBlockBounds(bx, bz);
      const lot = getSpecialLotAt(bx, bz);
      ctx.fillStyle = lot?.id === 'park' ? BRAND.colors.hudRadarPark : '#262b33';
      ctx.fillRect(b.minX, b.minZ, BLOCK_SIZE, BLOCK_SIZE);
    }
  }

  drawGrand(ctx, 0, 0, 1);
  drawMercado(ctx, 0, 0, 1);

  drawVista(ctx, 0, 0, 1);
  drawNorthgate(ctx, 0, 0, 1);
  drawDowntown(ctx, 0, 0, 1);
  drawRail(ctx, 0, 0, 1);
  // Subtle road dividers
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  for (const rc of ROAD_COORDS) {
    ctx.beginPath();
    ctx.moveTo(-CITY_HALF, rc);
    ctx.lineTo(CITY_HALF, rc);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rc, -CITY_HALF);
    ctx.lineTo(rc, CITY_HALF);
    ctx.stroke();
  }

  staticRadarLayer = c;
  return c;
}

export function Radar({ hud, isMobile }: RadarProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const size = isMobile ? 124 : 178;

  // Resize backing store only when size/DPR changes (not every 50 ms HUD tick!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, [size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const rad = size / 2 - 4;
    const scale = isMobile ? 0.54 : 0.68;
    const rotate = hud.settings.rotateRadar;
    const rotAngle = rotate ? hud.cameraYaw : 0;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(4, 4, size - 8, size - 8, 12);
    ctx.clip();

    ctx.fillStyle = BRAND.colors.hudRadarBg;
    ctx.fillRect(0, 0, size, size);

    ctx.translate(cx, cy);
    if (rotate) {
      ctx.rotate(rotAngle);
    }
    ctx.scale(scale, scale);
    ctx.translate(-hud.playerX, -hud.playerZ);

    // Static map layer (prerendered once; GPS route below stays dynamic)
    ctx.drawImage(getStaticRadarLayer(), -1050, -1050, 2800, 2050);

    // GPS route line
    if (hud.gpsRoute.length > 1) {
      ctx.strokeStyle = hud.gpsColor;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(hud.gpsRoute[0].x, hud.gpsRoute[0].z);
      for (let i = 1; i < hud.gpsRoute.length; i++) {
        ctx.lineTo(hud.gpsRoute[i].x, hud.gpsRoute[i].z);
      }
      ctx.stroke();
    }

    ctx.restore();

    const toRadar = (wx: number, wz: number) => {
      let dx = (wx - hud.playerX) * scale;
      let dz = (wz - hud.playerZ) * scale;
      if (rotate) {
        const c = Math.cos(rotAngle);
        const s = Math.sin(rotAngle);
        const rx = dx * c - dz * s;
        const rz = dx * s + dz * c;
        dx = rx;
        dz = rz;
      }
      const maxR = rad - 10;
      const d = Math.hypot(dx, dz);
      if (d > maxR) {
        dx = (dx / d) * maxR;
        dz = (dz / d) * maxR;
      }
      return { x: cx + dx, y: cy + dz };
    };

    // Blips
    const blink = Math.floor(Date.now() / 220) % 2 === 0;
    for (const b of hud.blips) {
      const p = toRadar(b.x, b.z);
      ctx.save();
      if (b.kind === 'cop') {
        ctx.fillStyle = blink ? '#ff333b' : '#3d8bff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else if (b.label) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#000';
        ctx.font = 'bold 10px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, p.x, p.y + 0.5);
      } else {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, b.kind === 'waypoint' ? 6 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    }

    // North badge
    const nPos = toRadar(hud.playerX, hud.playerZ - 1000);
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(nPos.x, nPos.y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nPos.x, nPos.y + 0.5);

    // Player arrow
    ctx.save();
    ctx.translate(cx, cy);
    const arrowRot = rotate ? hud.cameraYaw - hud.playerYaw + Math.PI : -hud.playerYaw + Math.PI;
    ctx.rotate(arrowRot);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5.5, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5.5, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Frame border
    ctx.strokeStyle = 'rgba(0,0,0,0.88)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(4, 4, size - 8, size - 8, 12);
    ctx.stroke();
  }, [hud, size, isMobile]);

  const hpPct = Math.max(0, Math.min(100, (hud.health / hud.maxHealth) * 100));
  const armPct = Math.max(0, Math.min(100, (hud.armour / hud.maxArmour) * 100));

  return (
    <div
      style={{
        position: 'absolute',
        ...(isMobile ? { top: 14, left: 14 } : { bottom: 20, left: 20 }),
        width: size,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: size,
          height: size,
          borderRadius: 12,
          boxShadow: '0 4px 16px rgba(0,0,0,0.55)',
        }}
      />
      <div style={{ display: 'flex', gap: 4, marginTop: 5, padding: '0 4px' }}>
        <div
          style={{
            flex: 1,
            height: 8,
            background: 'rgba(0,0,0,0.68)',
            borderRadius: 2,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.8)',
          }}
        >
          <div
            style={{
              width: `${hpPct}%`,
              height: '100%',
              background: hud.health < 25 ? BRAND.colors.hudRed : BRAND.colors.hudHealth,
              transition: 'width 0.12s linear',
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            height: 8,
            background: 'rgba(0,0,0,0.68)',
            borderRadius: 2,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.8)',
          }}
        >
          <div
            style={{
              width: `${armPct}%`,
              height: '100%',
              background: BRAND.colors.hudArmour,
              transition: 'width 0.12s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
}
