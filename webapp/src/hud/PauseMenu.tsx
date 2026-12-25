import { useEffect, useRef } from 'react';
import { BRAND, type MenuTab, type TimePreset } from '../game/brand';
import {
  BLOCK_SIZE,
  CITY_HALF,
  DISTRICT_NAMES,
  GRID_BLOCKS,
  SPECIAL_LOTS,
  WATER_EDGES,
  getBlockBounds,
  getSpecialLotAt,
} from '../game/data/city';
import { MISSIONS } from '../game/data/missions';
import { formatClock, formatMoney, formatTimeMMSS } from '../game/math';
import type { HudSnapshot, SettingsState, Vec2 } from '../game/types';

interface PauseMenuProps {
  hud: HudSnapshot;
  onClose: () => void;
  onTabChange: (tab: MenuTab) => void;
  onSetWaypoint: (pt: Vec2 | null) => void;
  onUpdateSettings: (patch: Partial<SettingsState>) => void;
  onNewGame: () => void;
}

export function PauseMenu({
  hud,
  onClose,
  onTabChange,
  onSetWaypoint,
  onUpdateSettings,
  onNewGame,
}: PauseMenuProps) {
  const mapCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mapSize = 460;
  const worldSpan = 880; // covers harbor water, beach, hills

  useEffect(() => {
    if (hud.menuTab !== 'MAP') return;
    const canvas = mapCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const toPx = (wx: number, wz: number) => ({
      x: ((wx + worldSpan / 2) / worldSpan) * mapSize,
      y: ((wz + worldSpan / 2) / worldSpan) * mapSize,
    });

    ctx.fillStyle = '#25313d';
    ctx.fillRect(0, 0, mapSize, mapSize);

    // Water south & west
    ctx.fillStyle = BRAND.colors.hudRadarWater;
    const seaTop = toPx(0, WATER_EDGES.seaStartZ).y;
    ctx.fillRect(0, seaTop, mapSize, mapSize - seaTop);
    const harbRight = toPx(WATER_EDGES.harborEdgeX, 0).x;
    ctx.fillRect(0, 0, harbRight, mapSize);

    // Beach
    ctx.fillStyle = '#b5a37a';
    const bTop = toPx(-CITY_HALF - 14, WATER_EDGES.beachStartZ);
    const bBot = toPx(CITY_HALF + 60, WATER_EDGES.seaStartZ);
    ctx.fillRect(bTop.x, bTop.y, bBot.x - bTop.x, bBot.y - bTop.y);

    // City road grid base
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

    // District labels
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.font = 'bold 13px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    const distLabels: Array<[string, number, number]> = [
      [DISTRICT_NAMES.vista_hills.toUpperCase(), -60, -245],
      [DISTRICT_NAMES.downtown.toUpperCase(), 0, -25],
      [DISTRICT_NAMES.mercado.toUpperCase(), 220, 10],
      [DISTRICT_NAMES.harbor.toUpperCase(), -255, 80],
      [DISTRICT_NAMES.palm_beach.toUpperCase(), 40, 270],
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
      ctx.arc(p.x, p.y, b.label ? 9 : 6, 0, Math.PI * 2);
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
    void BLOCK_SIZE;
  }, [hud, mapSize]);

  const handleMapClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    const wx = (nx - 0.5) * worldSpan;
    const wz = (ny - 0.5) * worldSpan;
    onSetWaypoint({ x: wx, z: wz });
  };

  const progressPct = Math.round((hud.completedIds.length / MISSIONS.length) * 100);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 12, 16, 0.9)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 50,
        padding: '26px 40px',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderBottom: '1px solid rgba(255,255,255,0.18)',
          paddingBottom: 14,
        }}
      >
        <div>
          <div className="wordmark" style={{ fontSize: 34, color: '#fff', lineHeight: 1 }}>
            {BRAND.title}
          </div>
          <div className="hud-condensed" style={{ fontSize: 16, color: BRAND.colors.hudGold, marginTop: 2 }}>
            {BRAND.cityName.toUpperCase()} — {BRAND.playerName.toUpperCase()}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 15 }}>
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

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginTop: 14, marginBottom: 18 }}>
        {BRAND.words.menuTabs.map((tab) => {
          const active = hud.menuTab === tab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              style={{
                flex: 1,
                maxWidth: 180,
                padding: '9px 14px',
                background: active ? '#fff' : 'rgba(255,255,255,0.08)',
                color: active ? '#000' : '#fff',
                border: 'none',
                borderTop: `3px solid ${active ? BRAND.colors.hudGold : 'transparent'}`,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '0.06em',
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', gap: 28, alignItems: 'flex-start' }}>
        {hud.menuTab === 'MAP' && (
          <>
            <canvas
              ref={mapCanvasRef}
              width={mapSize}
              height={mapSize}
              onClick={handleMapClick}
              style={{
                width: Math.min(mapSize, 460),
                maxWidth: '100%',
                aspectRatio: '1',
                border: '2px solid rgba(255,255,255,0.28)',
                cursor: 'crosshair',
              }}
            />
            <div style={{ minWidth: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="hud-condensed" style={{ fontSize: 20, fontWeight: 700, color: BRAND.colors.hudGold }}>
                LEGEND
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
                Click anywhere on the map to drop a purple GPS waypoint.
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 14, marginTop: 4 }}>
                <div><b style={{ color: '#f0c850' }}>R / D / V</b> — Story Missions</div>
                <div><b style={{ color: '#f0c850' }}>S</b> — Respray Shop ($250)</div>
                <div><b style={{ color: '#5ec96f' }}>H</b> — Palmera General</div>
                <div><b style={{ color: '#5aa9e6' }}>P</b> — PCPD Station</div>
                <div><b style={{ color: '#b26ef0' }}>●</b> — Your Waypoint</div>
                <div><b style={{ color: '#fff' }}>●</b> — {BRAND.playerName}</div>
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
                  }}
                >
                  Clear Waypoint
                </button>
              )}
              <div style={{ marginTop: 12, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>
                {SPECIAL_LOTS.map((l) => l.name).join(' • ')}
              </div>
            </div>
          </>
        )}

        {hud.menuTab === 'BRIEF' && (
          <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold }}>
              STORY JOBS
            </div>
            {MISSIONS.map((m) => {
              const done = hud.completedIds.includes(m.id);
              const active = hud.activeMissionId === m.id;
              return (
                <div
                  key={m.id}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderLeft: `4px solid ${done ? BRAND.colors.hudGreen : active ? BRAND.colors.hudGold : '#5a6270'}`,
                    padding: '12px 16px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="hud-condensed" style={{ fontSize: 20, fontWeight: 700 }}>
                      {m.title} <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15 }}>({m.giver})</span>
                    </div>
                    <div className="hud-condensed" style={{ fontSize: 15, fontWeight: 700, color: done ? BRAND.colors.hudGreen : active ? BRAND.colors.hudGold : '#cfd5dc' }}>
                      {done ? 'PASSED' : active ? 'ACTIVE' : formatMoney(m.reward)}
                    </div>
                  </div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', marginTop: 4 }}>{m.description}</div>
                </div>
              );
            })}
          </div>
        )}

        {hud.menuTab === 'STATS' && (
          <div style={{ maxWidth: 520, width: '100%' }}>
            <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 12 }}>
              PALMERA CITY STATS
            </div>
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
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  fontSize: 15,
                }}
              >
                <span style={{ color: 'rgba(255,255,255,0.72)' }}>{k}</span>
                <span style={{ fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>
        )}

        {hud.menuTab === 'SETTINGS' && (
          <div style={{ maxWidth: 520, width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="hud-condensed" style={{ fontSize: 22, fontWeight: 700, color: BRAND.colors.hudGold }}>
              SETTINGS
            </div>

            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Time of Day</span>
              <select
                value={hud.settings.timePreset}
                onChange={(e) => onUpdateSettings({ timePreset: e.target.value as TimePreset })}
                style={{ background: '#1e242e', color: '#fff', border: '1px solid #555', padding: '5px 10px' }}
              >
                <option value="auto">Auto (Cycle)</option>
                <option value="day">Day</option>
                <option value="sunset">Sunset</option>
                <option value="night">Night</option>
              </select>
            </label>

            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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

            <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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

            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5, marginTop: 6 }}>
              <b>Controls:</b> WASD move/drive • Mouse look (click locks pointer, drag works) • Shift sprint • Space jump/handbrake • F enter/exit • Click/J attack • Q weapon • H horn • V camera • M map • Esc pause
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
