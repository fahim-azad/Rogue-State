import { drawNorthgate } from '../game/data/northgate';
import { drawVista } from '../game/data/vista';
import {drawRail} from '../game/data/railLine';
import { drawMercado } from '../game/data/mercado';
import { drawDowntown } from '../game/data/downtown';
import { drawGrand } from '../game/data/grand';
import { drawHarbor } from '../game/data/harbor';
import { useEffect, useRef, useState } from 'react';
import { BRAND, type MenuTab, type TimePreset } from '../game/brand';
import {
  FABRIC_SWATCHES,
  HAIR_STYLES,
  HAIR_SWATCHES,
  SKIN_SWATCHES,
  getCategoriesForGender,
  getOutfitDef,
  getOutfitsForGender,
  type OutfitCategory,
} from '../game/data/wardrobe';
import {
  BRIDGE_ZS,
  CITY_HALF,
  DISTRICT_NAMES,
  GRID_BLOCKS,
  RIVER_HALF_WIDTH,
  SPECIAL_LOTS,
  WATER_EDGES,
  getBlockBounds,
  getRiverCenterX,
  getSpecialLotAt,
} from '../game/data/city';
import { MISSIONS } from '../game/data/missions';
import { formatClock, formatMoney, formatTimeMMSS } from '../game/math';
import type { GenderId, HairId, HudSnapshot, SettingsState, Vec2 } from '../game/types';

interface PauseMenuProps {
  hud: HudSnapshot;
  onClose: () => void;
  onTabChange: (tab: MenuTab) => void;
  onSetWaypoint: (pt: Vec2 | null) => void;
  onUpdateSettings: (patch: Partial<SettingsState>) => void;
  onUpdateAppearance: (patch: {
    gender?: GenderId;
    hairStyle?: HairId;
    outfitId?: string;
    shirtColor?: string;
    pantsColor?: string;
    garmentColor?: string;
    skinColor?: string;
    hairColor?: string;
  }) => void;
  onNewGame: () => void;
}

export function PauseMenu({
  hud,
  onClose,
  onTabChange,
  onSetWaypoint,
  onUpdateSettings,
  onUpdateAppearance,
  onNewGame,
}: PauseMenuProps) {
  const mapCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [wardrobeCat, setWardrobeCat] = useState<OutfitCategory | 'ALL'>('ALL');
  const mapSize = 480;
  const worldSpan = 1540;

  useEffect(() => {
    if (hud.menuTab !== 'MAP') return;
    const canvas = mapCanvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(mapSize * dpr) || canvas.height !== Math.round(mapSize * dpr)) {
      canvas.width = Math.round(mapSize * dpr);
      canvas.height = Math.round(mapSize * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const toPx = (wx: number, wz: number) => ({
      x: ((wx - 10 + worldSpan / 2) / worldSpan) * mapSize,
      y: ((wz + 40 + worldSpan / 2) / worldSpan) * mapSize,
    });

    ctx.fillStyle = '#25313d';
    ctx.fillRect(0, 0, mapSize, mapSize);

    // Water south & west
    ctx.fillStyle = BRAND.colors.hudRadarWater;
    const seaTop = toPx(0, WATER_EDGES.seaStartZ).y;
    ctx.fillRect(0, seaTop, mapSize, mapSize - seaTop);
    const harbRight = toPx(WATER_EDGES.harborEdgeX, 0).x;
    ctx.fillRect(0, 0, harbRight, mapSize);
    const origin = toPx(0, 0);
    drawHarbor(ctx, origin.x, origin.y, mapSize / worldSpan);

    // Winding Palmera River
    ctx.strokeStyle = BRAND.colors.hudRadarWater;
    ctx.lineWidth = (RIVER_HALF_WIDTH * 2 / worldSpan) * mapSize;
    ctx.beginPath();
    for (let rz = -560; rz <= WATER_EDGES.seaStartZ + 10; rz += 24) {
      const p = toPx(getRiverCenterX(rz), rz);
      if (rz === -560) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // 3 River bridges
    ctx.fillStyle = '#9aa1ac';
    for (const bz of BRIDGE_ZS) {
      const rx = getRiverCenterX(bz);
      const bl = toPx(rx - 40, bz - 8);
      const br = toPx(rx + 40, bz + 8);
      ctx.fillRect(bl.x, bl.y, br.x - bl.x, br.y - bl.y);
    }

    // Beach
    ctx.fillStyle = '#b5a37a';
    const bTop = toPx(-CITY_HALF - 14, WATER_EDGES.beachStartZ);
    const bBot = toPx(CITY_HALF + 60, WATER_EDGES.seaStartZ);
    ctx.fillRect(bTop.x, bTop.y, bBot.x - bTop.x, bBot.y - bTop.y);

    // Road grid base
    const cTL = toPx(-CITY_HALF, -CITY_HALF);
    const cBR = toPx(CITY_HALF, CITY_HALF);
    ctx.fillStyle = '#6c737d';
    ctx.fillRect(cTL.x, cTL.y, cBR.x - cTL.x, cBR.y - cTL.y);

    // Blocks
    for (let bz = 0; bz < GRID_BLOCKS; bz++) {
      for (let bx = 0; bx < GRID_BLOCKS; bx++) {
        const b = getBlockBounds(bx, bz);
        const tl = toPx(b.minX, b.minZ);
        const br = toPx(b.maxX, b.maxZ);
        const lot = getSpecialLotAt(bx, bz);
        ctx.fillStyle = lot?.id === 'park' ? '#3d7a47' : '#2a2f38';
        ctx.fillRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y);
      }
    }

    drawGrand(ctx, origin.x, origin.y, mapSize / worldSpan);
    drawMercado(ctx, origin.x, origin.y, mapSize / worldSpan);

    drawVista(ctx, origin.x, origin.y, mapSize / worldSpan);
    drawNorthgate(ctx, origin.x, origin.y, mapSize / worldSpan);
    drawDowntown(ctx, origin.x, origin.y, mapSize / worldSpan);
    drawRail(ctx, origin.x, origin.y, mapSize / worldSpan);
    // District labels
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = 'bold 13px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    const distLabels: Array<[string, number, number]> = [
      [DISTRICT_NAMES.vista_hills.toUpperCase(), -60, -303],
      [DISTRICT_NAMES.downtown.toUpperCase(), 0, -25],
      [DISTRICT_NAMES.mercado.toUpperCase(), 220, 10],
      [DISTRICT_NAMES.harbor.toUpperCase(), -255, 80],
      [DISTRICT_NAMES.palm_beach.toUpperCase(), 40, 270],
      [DISTRICT_NAMES.east_ridge.toUpperCase(), 530, -320],
    ];
    for (const [label, wx, wz] of distLabels) {
      const p = toPx(wx, wz);
      ctx.fillText(label, p.x, p.y);
    }

    // GPS route
    if (hud.gpsRoute.length > 1) {
      ctx.strokeStyle = hud.gpsColor;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const s0 = toPx(hud.gpsRoute[0].x, hud.gpsRoute[0].z);
      ctx.moveTo(s0.x, s0.y);
      for (let i = 1; i < hud.gpsRoute.length; i++) {
        const pi = toPx(hud.gpsRoute[i].x, hud.gpsRoute[i].z);
        ctx.lineTo(pi.x, pi.y);
      }
      ctx.stroke();
    }

    // Blips
    for (const b of hud.blips) {
      const p = toPx(b.x, b.z);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, b.label ? 9.5 : 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (b.label) {
        ctx.fillStyle = '#000';
        ctx.font = 'bold 11px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, p.x, p.y + 0.5);
      }
    }

    // Player marker
    const pp = toPx(hud.playerX, hud.playerZ);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pp.x, pp.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }, [hud, mapSize]);

  const handleMapClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    const wx = (nx - 0.5) * worldSpan + 10;
    const wz = (ny - 0.5) * worldSpan - 40;
    onSetWaypoint({ x: wx, z: wz });
  };

  const progressPct = Math.round((hud.completedIds.length / MISSIONS.length) * 100);

  return (
    <div className="pause-shell">
      <div className="pause-header">
        <div>
          <div className="wordmark" style={{ fontSize: 32, color: '#fff', lineHeight: 1 }}>
            {BRAND.title} <span style={{ fontSize: 16, color: BRAND.colors.hudGold, fontFamily: "'Barlow Condensed', sans-serif", WebkitTextStroke: '0px', textShadow: 'none' }}>V4</span>
          </div>
          <div className="hud-condensed" style={{ fontSize: 16, color: BRAND.colors.hudGold, marginTop: 2 }}>
            {BRAND.cityName.toUpperCase()} — {BRAND.playerName.toUpperCase()}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 15 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>
              DAY {hud.dayCount} &nbsp;•&nbsp; {formatClock(hud.timeOfDayHours)}
            </div>
            <div className="hud-money" style={{ fontSize: 26, color: BRAND.colors.hudGreen }}>
              {formatMoney(hud.money)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#fff',
              color: '#000',
              border: 'none',
              padding: '8px 18px',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            RESUME
          </button>
        </div>
      </div>

      <div className="pause-tabs">
        {BRAND.words.menuTabs.map((tab) => {
          const active = hud.menuTab === tab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className="pause-tab-btn"
              style={{
                background: active ? '#fff' : 'rgba(255,255,255,0.08)',
                color: active ? '#000' : '#fff',
                borderTop: `3px solid ${active ? BRAND.colors.hudGold : 'transparent'}`,
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="pause-body">
        {hud.menuTab === 'MAP' && (
          <div className="pause-map-grid">
            <canvas
              ref={mapCanvasRef}
              onClick={handleMapClick}
              style={{
                width: '100%',
                maxWidth: mapSize,
                aspectRatio: '1',
                border: '2px solid rgba(255,255,255,0.28)',
                cursor: 'crosshair',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="hud-condensed" style={{ fontSize: 20, fontWeight: 700, color: BRAND.colors.hudGold }}>
                LEGEND
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.82)' }}>
                Click anywhere on the map to drop a purple GPS waypoint.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 14, marginTop: 4 }}>
                <div><b style={{ color: '#f0c850' }}>R / D / V</b> — Story Missions</div>
                <div><b style={{ color: '#f0c850' }}>S</b> — Respray Shop (${BRAND.economy.resprayCost})</div>
                <div><b style={{ color: '#e88b2e' }}>F</b> — Palmera Fuel Repair &amp; Refuel (${BRAND.economy.fuelCost})</div>
                <div><b style={{ color: '#2ea8cc' }}>B</b> — Palmera Central Bus Station</div>
                <div><b style={{ color: '#5ec96f' }}>H</b> — Palmera General</div>
                <div><b style={{ color: '#5aa9e6' }}>P</b> — PCPD Station</div>
                <div><b style={{ color: '#b26ef0' }}>●</b> — Your Waypoint</div>
                <div><b style={{ color: '#fff' }}>●</b> — {BRAND.playerName}</div>
                <div><b style={{ color: '#fff', background: '#000', border: '1px solid #fff', borderRadius: '50%', padding: '0 4px', fontSize: 11 }}>N</b> — North Compass Marker (Radar)</div>
              </div>
              {hud.waypoint && (
                <button
                  onClick={() => onSetWaypoint(null)}
                  style={{
                    marginTop: 8,
                    padding: '7px 14px',
                    background: 'rgba(178,110,240,0.25)',
                    border: '1px solid #b26ef0',
                    color: '#fff',
                    cursor: 'pointer',
                    alignSelf: 'flex-start',
                  }}
                >
                  Clear Waypoint
                </button>
              )}
              <div style={{ marginTop: 12, fontSize: 13, color: 'rgba(255,255,255,0.58)' }}>
                {SPECIAL_LOTS.map((l) => l.name).join(' • ')}
              </div>
            </div>
          </div>
        )}

        {hud.menuTab === 'WARDROBE' && (() => {
          const genderOutfits = getOutfitsForGender(hud.gender);
          const cats = getCategoriesForGender(hud.gender);
          const activeCat = wardrobeCat !== 'ALL' && !cats.includes(wardrobeCat) ? 'ALL' : wardrobeCat;
          const visibleOutfits = activeCat === 'ALL' ? genderOutfits : genderOutfits.filter((o) => o.category === activeCat);
          const curOutfit = getOutfitDef(hud.outfitId);

          const swatchRow = (label: string, list: Array<{ name: string; hex: string }>, current: string | undefined, onPick: (hex: string) => void) => (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {list.map((sw) => (
                  <button
                    key={`${label}_${sw.hex}`}
                    title={sw.name}
                    onClick={() => onPick(sw.hex)}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: sw.hex,
                      border: current?.toLowerCase() === sw.hex.toLowerCase() ? '2.5px solid #f0c850' : '1.5px solid rgba(255,255,255,0.3)',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          );

          return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold }}>
                  CHARACTER &amp; WARDROBE ({genderOutfits.length} OUTFITS)
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {(['male', 'female'] as GenderId[]).map((g) => {
                    const active = hud.gender === g;
                    return (
                      <button
                        key={g}
                        onClick={() => {
                          const first = getOutfitsForGender(g)[0];
                          setWardrobeCat('ALL');
                          onUpdateAppearance({
                            gender: g,
                            outfitId: first.id,
                            hairStyle: g === 'male' ? 'hair_quiff' : 'hair_ponytail',
                          });
                        }}
                        style={{
                          flex: 1,
                          padding: '8px 14px',
                          background: active ? BRAND.colors.hudGold : 'rgba(255,255,255,0.08)',
                          color: active ? '#000' : '#fff',
                          border: 'none',
                          fontWeight: 800,
                          cursor: 'pointer',
                          textTransform: 'uppercase',
                        }}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Hair Style</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {HAIR_STYLES.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => onUpdateAppearance({ hairStyle: h.id })}
                        style={{
                          padding: '5px 10px',
                          fontSize: 12.5,
                          background: hud.hairStyle === h.id ? '#fff' : 'rgba(255,255,255,0.1)',
                          color: hud.hairStyle === h.id ? '#000' : '#fff',
                          border: '1px solid rgba(255,255,255,0.18)',
                          borderRadius: 4,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {h.label}
                      </button>
                    ))}
                  </div>
                </div>

                {swatchRow('Skin Tone', SKIN_SWATCHES, hud.skinColor, (hex) => onUpdateAppearance({ skinColor: hex }))}
                {swatchRow('Hair Color', HAIR_SWATCHES, hud.hairColor, (hex) => onUpdateAppearance({ hairColor: hex }))}
                {swatchRow('Top Color', FABRIC_SWATCHES, hud.shirtColor, (hex) => onUpdateAppearance({ shirtColor: hex }))}
                {swatchRow('Bottom Color', FABRIC_SWATCHES, hud.pantsColor, (hex) => onUpdateAppearance({ pantsColor: hex }))}
                {curOutfit.garmentGlb && swatchRow('Drape / Coat Color', FABRIC_SWATCHES, hud.garmentColor, (hex) => onUpdateAppearance({ garmentColor: hex }))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <button
                    onClick={() => setWardrobeCat('ALL')}
                    style={{
                      padding: '4px 10px',
                      fontSize: 12,
                      background: activeCat === 'ALL' ? BRAND.colors.hudGold : 'rgba(255,255,255,0.1)',
                      color: activeCat === 'ALL' ? '#000' : '#fff',
                      border: 'none',
                      borderRadius: 3,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    ALL ({genderOutfits.length})
                  </button>
                  {cats.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setWardrobeCat(cat)}
                      style={{
                        padding: '4px 10px',
                        fontSize: 12,
                        background: activeCat === cat ? BRAND.colors.hudGold : 'rgba(255,255,255,0.1)',
                        color: activeCat === cat ? '#000' : '#fff',
                        border: 'none',
                        borderRadius: 3,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(136px, 1fr))',
                    gap: 6,
                    maxHeight: 360,
                    overflowY: 'auto',
                    paddingRight: 4,
                  }}
                >
                  {visibleOutfits.map((o) => {
                    const selected = hud.outfitId === o.id;
                    return (
                      <button
                        key={o.id}
                        onClick={() => onUpdateAppearance({ outfitId: o.id })}
                        style={{
                          textAlign: 'left',
                          padding: '7px 9px',
                          background: selected ? 'rgba(240,200,80,0.22)' : 'rgba(255,255,255,0.06)',
                          border: selected ? '1.5px solid #f0c850' : '1px solid rgba(255,255,255,0.12)',
                          borderRadius: 4,
                          color: '#fff',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 4,
                        }}
                      >
                        <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.15 }}>{o.name}</div>
                        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                          <span style={{ width: 11, height: 11, borderRadius: '50%', background: o.topColor, border: '1px solid rgba(255,255,255,0.4)' }} />
                          <span style={{ width: 11, height: 11, borderRadius: '50%', background: o.bottomColor, border: '1px solid rgba(255,255,255,0.4)' }} />
                          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>
                            {o.garmentGlb ? '3D DRAPE' : o.sleeveMode ?? 'std'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {hud.menuTab === 'BRIEF' && (
          <div>
            <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 12 }}>
              STORY JOBS — {progressPct}% COMPLETE
            </div>
            <div className="pause-brief-grid">
              {MISSIONS.map((m) => {
                const done = hud.completedIds.includes(m.id);
                const active = hud.activeMissionId === m.id;
                return (
                  <div
                    key={m.id}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderLeft: `4px solid ${done ? BRAND.colors.hudGreen : active ? BRAND.colors.hudGold : '#5a6270'}`,
                      padding: '14px 16px',
                      borderRadius: 3,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div className="hud-condensed" style={{ fontSize: 21, fontWeight: 700 }}>
                        {m.title} <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15 }}>({m.giver})</span>
                      </div>
                      <div className="hud-condensed" style={{ fontSize: 16, fontWeight: 700, color: done ? BRAND.colors.hudGreen : active ? BRAND.colors.hudGold : '#cfd5dc' }}>
                        {done ? 'PASSED' : active ? 'ACTIVE' : formatMoney(m.reward)}
                      </div>
                    </div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 6, lineHeight: 1.45 }}>{m.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {hud.menuTab === 'STATS' && (
          <div>
            <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 12 }}>
              PALMERA CITY STATS
            </div>
            <div className="pause-stats-grid">
              {[
                ['Progress', `${progressPct}% (${hud.completedIds.length}/${MISSIONS.length})`],
                ['Time Played', formatTimeMMSS(hud.stats.timePlayedSec)],
                ['Distance Traveled', `${(hud.stats.distanceMeters / 1000).toFixed(2)} km`],
                ['Cars Stolen', String(hud.stats.carsStolen)],
                ['People Knocked Down', String(hud.stats.peopleKnockedDown)],
                ['Shots Fired', String(hud.stats.shotsFired)],
                ['Max Wanted Stars', String(hud.stats.maxStars)],
                ['Times Wasted', String(hud.stats.timesWasted)],
                ['Times Busted', String(hud.stats.timesBusted)],
                ['Resprays Used', String(hud.stats.respraysUsed)],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderTop: '2px solid rgba(240,200,80,0.45)',
                    padding: '12px 14px',
                    borderRadius: 3,
                  }}
                >
                  <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k}</div>
                  <div className="hud-condensed" style={{ fontWeight: 700, fontSize: 26, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {hud.menuTab === 'SETTINGS' && (
          <div className="pause-settings-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold }}>
                SETTINGS
              </div>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span>Time of Day</span>
                <select
                  value={hud.settings.timePreset}
                  onChange={(e) => onUpdateSettings({ timePreset: e.target.value as TimePreset })}
                  style={{ background: '#1e242e', color: '#fff', border: '1px solid #555', padding: '6px 10px' }}
                >
                  <option value="auto">Auto (Cycle)</option>
                  <option value="day">Day</option>
                  <option value="sunset">Sunset</option>
                  <option value="night">Night (Wet Sodium)</option>
                </select>
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span>Mouse Sensitivity ({hud.settings.mouseSensitivity.toFixed(1)})</span>
                <input
                  type="range"
                  min="0.3"
                  max="2.2"
                  step="0.1"
                  value={hud.settings.mouseSensitivity}
                  onChange={(e) => onUpdateSettings({ mouseSensitivity: parseFloat(e.target.value) })}
                />
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span>Volume ({Math.round(hud.settings.volume * 100)}%)</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={hud.settings.volume}
                  onChange={(e) => onUpdateSettings({ volume: parseFloat(e.target.value) })}
                />
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Invert Mouse Look</span>
                <input
                  type="checkbox"
                  checked={hud.settings.invertLook}
                  onChange={(e) => onUpdateSettings({ invertLook: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Shadows</span>
                <input
                  type="checkbox"
                  checked={hud.settings.shadows}
                  onChange={(e) => onUpdateSettings({ shadows: e.target.checked })}
                />
              </label>

              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Rotate Radar</span>
                <input
                  type="checkbox"
                  checked={hud.settings.rotateRadar}
                  onChange={(e) => onUpdateSettings({ rotateRadar: e.target.checked })}
                />
              </label>

              <div style={{ marginTop: 8 }}>
                <button
                  onClick={onNewGame}
                  style={{
                    background: 'rgba(200,38,46,0.28)',
                    border: `1px solid ${BRAND.colors.hudRed}`,
                    color: '#fff',
                    padding: '8px 18px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Start a New Game
                </button>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px 18px', borderRadius: 4, borderLeft: `3px solid ${BRAND.colors.hudGold}` }}>
              <div className="hud-condensed" style={{ fontSize: 19, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 8 }}>
                CONTROLS &amp; V4 UPGRADES
              </div>
              <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.65 }}>
                <div><b>E / B</b> — Enter or exit / slide door</div>
                <div><b>E / B at stations</b> — Choose destination</div>
                <div><b>WASD / Arrows</b> — Move &amp; Drive</div>
                <div><b>Mouse</b> — Look (pointer lock or drag)</div>
                <div><b>Shift</b> — Sprint &nbsp;•&nbsp; <b>Space</b> — Jump / Handbrake Drift</div>
                <div><b>1–8 / Q</b> — 8 Weapons (Fists, Karambit, Tanto, Machete, TTI 9mm, SMG, Shotgun, Carbine)</div>
                <div><b>Click / J</b> — Street Fighter Combo / John Wick Gun-Fu</div>
                <div><b>G</b> — Guard / Block &nbsp;•&nbsp; <b>C</b> — Tactical Dodge Roll &nbsp;•&nbsp; <b>O</b> — Wardrobe</div>
                <div><b>F</b> — Enter/Exit Car &nbsp;•&nbsp; <b>K</b> — Open/Close Vehicle Doors &nbsp;•&nbsp; <b>R</b> — Reload</div>
                <div><b>H</b> — Horn &nbsp;•&nbsp; <b>V</b> — Camera &nbsp;•&nbsp; <b>M</b> — Map &nbsp;•&nbsp; <b>N</b> — Mute &nbsp;•&nbsp; <b>Esc</b> — Pause</div>
                <div style={{ marginTop: 10, color: 'rgba(255,255,255,0.6)', fontSize: 12.5 }}>
                  61 optimized GLBs (66 MB, 0 Draco): human+model.rar rigged heroes, 6 GTA NPC archetypes, 3 photoscanned crowd groups, 12 clearcoat vehicles (incl. Shelby GT500, 2016 Nissan Frontier, 1971 Hemi &apos;Cuda &amp; Corvette Stingray), 5 tree species, transit kit &amp; full V3 wardrobe.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
