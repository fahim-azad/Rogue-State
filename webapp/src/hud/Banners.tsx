import { BRAND } from '../game/brand';
import { formatMoney, formatTimeMMSS } from '../game/math';
import type { HudSnapshot } from '../game/types';

export function Banners({ hud, isMobile }: { hud: HudSnapshot; isMobile: boolean }) {
  const tokenColor = (c?: string) => {
    switch (c) {
      case 'yellow': return BRAND.colors.hudGold;
      case 'blue': return BRAND.colors.hudBlue;
      case 'red': return BRAND.colors.hudRed;
      case 'green': return BRAND.colors.hudGreen;
      default: return '#ffffff';
    }
  };

  return (
    <>
      {/* Hit red edge vignette */}
      {hud.hitVignette > 0.02 && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(circle, transparent 48%, rgba(200,38,46,${hud.hitVignette * 0.55}) 100%)`,
            zIndex: 18,
          }}
        />
      )}

      {/* Respray / service flash */}
      {hud.resprayFlash > 0.02 && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            background: `rgba(255,255,255,${hud.resprayFlash * 0.72})`,
            zIndex: 35,
          }}
        />
      )}

      {/* Pistol reticle (camera is now offset over-the-shoulder so center reticle clears Nico's head!) */}
      {hud.reticleVisible && (
        <div
          style={{
            position: 'fixed',
            left: '50%',
            top: '50%',
            width: hud.reticleLocked ? 22 : 14,
            height: hud.reticleLocked ? 22 : 14,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: `2px solid ${hud.reloading ? BRAND.colors.hudGold : hud.reticleRed ? BRAND.colors.hudRed : hud.reticleLocked ? BRAND.colors.hudGold : '#ffffff'}`,
            boxShadow: '0 0 4px rgba(0,0,0,0.85)',
            pointerEvents: 'none',
            zIndex: 19,
            opacity: hud.reloading ? 0.55 : 1,
            transition: 'width 0.1s, height 0.1s',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 4,
              height: 4,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              background: hud.reticleRed ? BRAND.colors.hudRed : '#ffffff',
            }}
          />
        </div>
      )}

      {/* Onboarding controls card — sits cleanly clear of mobile top-left radar and PAUSE button */}
      {hud.helpTimer > 0 && hud.phase === 'playing' && !hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: isMobile ? 160 : 18,
            left: isMobile ? 14 : 20,
            maxWidth: isMobile ? 235 : 325,
            background: 'rgba(10, 12, 16, 0.8)',
            borderLeft: `3px solid ${BRAND.colors.hudGold}`,
            padding: isMobile ? '8px 11px' : '10px 14px',
            fontSize: isMobile ? 12 : 13,
            lineHeight: 1.45,
            color: '#f2f4f8',
            pointerEvents: 'none',
            zIndex: 25,
            opacity: hud.helpTimer < 1.5 ? hud.helpTimer / 1.5 : 1,
          }}
        >
          <div className="hud-condensed" style={{ fontSize: isMobile ? 13 : 14, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 4 }}>
            {isMobile ? 'PALMERA CITY — TOUCH' : 'PALMERA CITY — CONTROLS'}
          </div>
          {isMobile ? (
            <>
              <div><b>Left Stick</b> Move / Steer &nbsp;•&nbsp; <b>Drag Right</b> Look</div>
              <div><b>CAR / EXIT</b> Vehicle &nbsp;•&nbsp; <b>GUN</b> Weapon &nbsp;•&nbsp; <b>HIT</b> Attack</div>
            </>
          ) : (
            <>
              <div><b>WASD</b> Move / Drive &nbsp;•&nbsp; <b>Mouse</b> Look &nbsp;•&nbsp; <b>Space</b> Jump / Drift</div>
              <div><b>1–8 / Q</b> Weapons &nbsp;•&nbsp; <b>Click / J</b> Combo / Gun-Fu &nbsp;•&nbsp; <b>R</b> Reload</div>
              <div><b>G</b> Guard / Block &nbsp;•&nbsp; <b>C</b> Dodge Roll &nbsp;•&nbsp; <b>O</b> Wardrobe</div>
              <div><b>F</b> Car &nbsp;•&nbsp; <b>V</b> Camera &nbsp;•&nbsp; <b>M</b> Map &nbsp;•&nbsp; <b>N</b> Mute &nbsp;•&nbsp; <b>Esc</b> Pause</div>
            </>
          )}
        </div>
      )}

      {/* Demo mode badge — shifted below mobile PAUSE button when on narrow touch screens */}
      {hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: isMobile ? 56 : 18,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(10,12,16,0.84)',
            border: `1px solid ${BRAND.colors.hudGold}`,
            padding: '5px 14px',
            borderRadius: 20,
            fontSize: isMobile ? 11 : 13,
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: BRAND.colors.hudGold,
            whiteSpace: 'nowrap',
            maxWidth: '92vw',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            pointerEvents: 'none',
            zIndex: 30,
          }}
        >
          {hud.demoLabel}
        </div>
      )}

      {/* Street Fighter Combo Counter & Guard / Dodge Indicator */}
      {hud.phase === 'playing' && (hud.comboCount > 0 || hud.comboBanner) && (
        <div
          style={{
            position: 'fixed',
            right: isMobile ? 16 : 30,
            top: isMobile ? 150 : 196,
            textAlign: 'right',
            pointerEvents: 'none',
            zIndex: 26,
            opacity: Math.min(1, hud.comboTimer * 1.4),
          }}
        >
          {hud.comboCount > 1 && (
            <div
              className="wordmark"
              style={{
                fontSize: isMobile ? 34 : 46,
                lineHeight: 0.92,
                color: hud.comboBanner === 'K.O.!' ? '#ff4438' : '#ffd84d',
                textShadow: '0 4px 12px rgba(0,0,0,0.85)',
              }}
            >
              {hud.comboCount} HIT
            </div>
          )}
          <div
            className="hud-condensed text-outline"
            style={{
              fontSize: isMobile ? 17 : 22,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: hud.comboBanner === 'K.O.!' ? '#ff5544' : hud.comboBanner === 'GUN-FU!' ? '#5ecfff' : '#ffffff',
            }}
          >
            {hud.comboBanner ?? (hud.comboCount > 1 ? 'COMBO!' : '')}
          </div>
        </div>
      )}

      {hud.phase === 'playing' && (hud.blocking || hud.dodging) && (
        <div
          style={{
            position: 'fixed',
            left: '50%',
            bottom: isMobile ? 210 : 78,
            transform: 'translateX(-50%)',
            background: hud.blocking ? 'rgba(90,169,230,0.28)' : 'rgba(240,200,80,0.28)',
            border: `1px solid ${hud.blocking ? '#5aa9e6' : '#f0c850'}`,
            borderRadius: 4,
            padding: '2px 12px',
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: '0.1em',
            color: '#fff',
            pointerEvents: 'none',
            zIndex: 25,
          }}
        >
          {hud.blocking ? 'GUARDING' : 'DODGE ROLL'}
        </div>
      )}

      {/* Context prompt — never overlaps mobile top-left radar */}
      {hud.contextPrompt && !hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: isMobile ? (hud.helpTimer > 0 ? 238 : 160) : hud.helpTimer > 0 ? 142 : 20,
            left: isMobile ? 14 : 20,
            maxWidth: isMobile ? 250 : 380,
            background: 'rgba(10, 12, 16, 0.84)',
            borderLeft: `3px solid ${BRAND.colors.hudGold}`,
            padding: '7px 13px',
            borderRadius: 3,
            fontSize: isMobile ? 12 : 14,
            fontWeight: 600,
            pointerEvents: 'none',
            zIndex: 25,
          }}
        >
          {hud.contextPrompt}
        </div>
      )}

      {/* Mission start title card */}
      {hud.titleCard && hud.phase === 'playing' && (
        <div
          className="banner-anim"
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            top: '28%',
            textAlign: 'center',
            pointerEvents: 'none',
            zIndex: 32,
          }}
        >
          <div className="hud-condensed text-outline" style={{ fontSize: isMobile ? 40 : 56, fontWeight: 800, color: '#fff', letterSpacing: '0.06em' }}>
            {hud.titleCard.title}
          </div>
          <div className="hud-condensed text-outline" style={{ fontSize: isMobile ? 18 : 22, fontWeight: 600, color: BRAND.colors.hudGold }}>
            {hud.titleCard.sub}
          </div>
        </div>
      )}

      {/* Mission Passed / Failed overlay */}
      {hud.missionOutcome && (
        <div
          className="banner-anim"
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            top: '32%',
            background: 'rgba(0, 0, 0, 0.78)',
            borderTop: `2px solid ${hud.missionOutcome.passed ? BRAND.colors.hudGold : BRAND.colors.hudRed}`,
            borderBottom: `2px solid ${hud.missionOutcome.passed ? BRAND.colors.hudGold : BRAND.colors.hudRed}`,
            padding: '22px 24px',
            textAlign: 'center',
            pointerEvents: 'none',
            zIndex: 36,
          }}
        >
          <div
            className="wordmark"
            style={{
              fontSize: isMobile ? 36 : 48,
              color: hud.missionOutcome.passed ? BRAND.colors.hudGold : BRAND.colors.hudRed,
            }}
          >
            {hud.missionOutcome.title}
          </div>
          <div className="hud-condensed" style={{ fontSize: isMobile ? 18 : 22, color: '#e6e8ec', marginTop: 4 }}>
            {hud.missionOutcome.reason}
          </div>
          {hud.missionOutcome.passed && (
            <div style={{ display: 'inline-flex', gap: 32, marginTop: 14, fontSize: 18, fontWeight: 600 }}>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.65)', marginRight: 8 }}>{BRAND.words.reward}</span>
                <span style={{ color: BRAND.colors.hudGreen }}>{formatMoney(hud.missionOutcome.reward)}</span>
              </div>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.65)', marginRight: 8 }}>{BRAND.words.time}</span>
                <span style={{ color: '#fff' }}>{formatTimeMMSS(hud.missionOutcome.duration)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WASTED / BUSTED overlay */}
      {(hud.phase === 'wasted' || hud.phase === 'busted') && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(20, 22, 26, 0.42)',
            backdropFilter: 'grayscale(1) contrast(1.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 40,
          }}
        >
          <div
            className="banner-anim"
            style={{
              width: '100%',
              padding: '28px 0',
              background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.85) 80%, transparent)',
              textAlign: 'center',
            }}
          >
            <div
              className="wordmark"
              style={{
                fontSize: isMobile ? 48 : 64,
                color: hud.phase === 'wasted' ? BRAND.colors.hudRed : BRAND.colors.hudBlue,
              }}
            >
              {hud.phase === 'wasted' ? BRAND.words.wasted : BRAND.words.busted}
            </div>
          </div>
        </div>
      )}

      {/* Bottom objective subtitle */}
      {hud.subtitle.length > 0 && hud.phase === 'playing' && (
        <div
          style={{
            position: 'fixed',
            bottom: isMobile ? 156 : 24,
            left: '50%',
            transform: 'translateX(-50%)',
            maxWidth: isMobile ? '88vw' : '58vw',
            textAlign: 'center',
            pointerEvents: 'none',
            zIndex: 24,
          }}
        >
          <span
            className="text-outline"
            style={{
              fontSize: isMobile ? 15 : 20,
              fontWeight: 600,
              lineHeight: 1.3,
              background: 'rgba(0,0,0,0.42)',
              padding: '4px 12px',
              borderRadius: 4,
            }}
          >
            {hud.subtitle.map((tok, i) => (
              <span key={i} style={{ color: tokenColor(tok.color) }}>
                {tok.text}
              </span>
            ))}
          </span>
        </div>
      )}
    </>
  );
}
