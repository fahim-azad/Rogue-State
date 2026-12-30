import { BRAND } from '../game/brand';
import { WEAPON_SPECS } from '../game/data/wardrobe';
import { formatMoney } from '../game/math';
import type { HudSnapshot } from '../game/types';

interface TopRightHudProps {
  hud: HudSnapshot;
  muted: boolean;
  onToggleMute: () => void;
}

export function TopRightHud({ hud, muted, onToggleMute }: TopRightHudProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 18,
        right: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 6,
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      {/* Weapon icon + ammo + quick mute button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          onClick={onToggleMute}
          title={muted ? 'Unmute audio (N)' : 'Mute audio (N)'}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(0,0,0,0.58)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 4,
            padding: '4px 7px',
            color: muted ? BRAND.colors.hudRed : '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
        >
          {muted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </svg>
          )}
        </button>

        <div
          style={{
            background: 'rgba(0,0,0,0.62)',
            border: `1px solid ${hud.reloading ? BRAND.colors.hudGold : 'rgba(255,255,255,0.2)'}`,
            borderRadius: 4,
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span
            className="hud-condensed"
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: BRAND.colors.hudGold,
              background: 'rgba(240,200,80,0.16)',
              borderRadius: 3,
              padding: '1px 4px',
            }}
          >
            {WEAPON_SPECS[hud.weapon].slot}
          </span>
          {WEAPON_SPECS[hud.weapon].isGun ? (
            <svg width="24" height="14" viewBox="0 0 28 16" fill="#ffffff">
              <path d="M1 4h22v3h-3v2h-4l-1.5 6h-3.5l1-6H1V4z" />
            </svg>
          ) : WEAPON_SPECS[hud.weapon].isBlade ? (
            <svg width="22" height="16" viewBox="0 0 24 16" fill="#d9eeff">
              <path d="M2 12l6-4 12-6-3 7-8 4-3 2z" />
            </svg>
          ) : (
            <svg width="18" height="16" viewBox="0 0 20 18" fill="#ffffff">
              <path d="M4 6h12v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6zM5 3h2v3H5zM8 2h2v4H8zM11 2h2v4h-2zM14 3h2v3h-2z" />
            </svg>
          )}
          <span
            className="hud-condensed text-outline"
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: hud.reloading ? BRAND.colors.hudGold : '#ffffff',
            }}
          >
            {WEAPON_SPECS[hud.weapon].isGun
              ? hud.reloading
                ? `${WEAPON_SPECS[hud.weapon].shortLabel} RELOAD`
                : `${WEAPON_SPECS[hud.weapon].shortLabel} ${hud.ammo}/${hud.maxAmmo}`
              : WEAPON_SPECS[hud.weapon].shortLabel}
          </span>
        </div>
      </div>

      {/* 5 Wanted Stars */}
      {hud.stars > 0 && (
        <div style={{ display: 'flex', gap: 3 }} className={hud.starsFlashing ? 'star-flash' : undefined}>
          {Array.from({ length: 5 }, (_, i) => {
            const active = i < hud.stars;
            return (
              <svg
                key={i}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                style={{
                  filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.85))',
                  opacity: active ? 1 : 0.25,
                }}
              >
                <path
                  d="M12 2l2.9 6.2 6.8.9-5 4.8 1.2 6.8L12 17.5 6.1 20.7l1.2-6.8-5-4.8 6.8-.9L12 2z"
                  fill={active ? '#ffffff' : '#000000'}
                  stroke="#000000"
                  strokeWidth="1.6"
                />
              </svg>
            );
          })}
        </div>
      )}

      {/* Money */}
      <div className="hud-money" style={{ fontSize: 34, lineHeight: 1, color: '#ffffff' }}>
        {formatMoney(hud.money)}
      </div>

      {/* +/- Money Delta */}
      {hud.moneyDelta && (
        <div
          key={hud.moneyDelta.id}
          className="hud-money delta-anim"
          style={{
            fontSize: 24,
            lineHeight: 1,
            color: hud.moneyDelta.amount >= 0 ? BRAND.colors.hudGreen : BRAND.colors.hudRed,
          }}
        >
          {hud.moneyDelta.amount >= 0 ? `+${formatMoney(hud.moneyDelta.amount)}` : formatMoney(hud.moneyDelta.amount)}
        </div>
      )}

      {/* Rush Hour mission progress & timer rows */}
      {hud.missionProgressRow && (
        <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4, minWidth: 160 }}>
          <div
            style={{
              background: 'rgba(10,12,16,0.78)',
              padding: '4px 10px',
              borderLeft: `3px solid ${BRAND.colors.hudGold}`,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <span className="hud-condensed" style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', fontWeight: 600 }}>
              {hud.missionProgressRow.label}
            </span>
            <span className="hud-condensed" style={{ fontSize: 18, color: '#fff', fontWeight: 700 }}>
              {hud.missionProgressRow.value}
            </span>
          </div>
          {hud.missionTimeRow && (
            <div
              style={{
                background: 'rgba(10,12,16,0.78)',
                padding: '4px 10px',
                borderLeft: `3px solid ${hud.missionTimeRow.urgent ? BRAND.colors.hudRed : '#ffffff'}`,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <span className="hud-condensed" style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', fontWeight: 600 }}>
                {hud.missionTimeRow.label}
              </span>
              <span
                className="hud-condensed"
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: hud.missionTimeRow.urgent ? BRAND.colors.hudRed : '#fff',
                }}
              >
                {hud.missionTimeRow.value}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
