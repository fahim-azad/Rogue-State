import { BRAND } from '../game/brand';
import { formatMoney, formatTimeMMSS } from '../game/math';
import type { HudSnapshot } from '../game/types';

export function Banners({ hud }: { hud: HudSnapshot }) {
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

      {/* Respray screen dip */}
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

      {/* Pistol reticle with soft lock-on */}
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
            border: `2px solid ${hud.reticleRed ? BRAND.colors.hudRed : hud.reticleLocked ? BRAND.colors.hudGold : '#ffffff'}`,
            boxShadow: '0 0 4px rgba(0,0,0,0.85)',
            pointerEvents: 'none',
            zIndex: 19,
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

      {/* 9-second controls help box */}
      {hud.helpTimer > 0 && hud.phase === 'playing' && !hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: 18,
            left: 20,
            maxWidth: 310,
            background: 'rgba(10, 12, 16, 0.78)',
            borderLeft: `3px solid ${BRAND.colors.hudGold}`,
            padding: '10px 14px',
            fontSize: 13,
            lineHeight: 1.45,
            color: '#f2f4f8',
            pointerEvents: 'none',
            zIndex: 25,
            opacity: hud.helpTimer < 1.5 ? hud.helpTimer / 1.5 : 1,
          }}
        >
          <div className="hud-condensed" style={{ fontSize: 14, fontWeight: 700, color: BRAND.colors.hudGold, marginBottom: 4 }}>
            PALMERA CITY — CONTROLS
          </div>
          <div><b>WASD</b> Move / Drive &nbsp;•&nbsp; <b>Mouse</b> Look</div>
          <div><b>Shift</b> Sprint &nbsp;•&nbsp; <b>Space</b> Jump / Handbrake</div>
          <div><b>F</b> Enter/Exit Car &nbsp;•&nbsp; <b>Click / J</b> Attack &nbsp;•&nbsp; <b>Q</b> Weapon</div>
          <div><b>H</b> Horn &nbsp;•&nbsp; <b>V</b> Camera &nbsp;•&nbsp; <b>M</b> Map &nbsp;•&nbsp; <b>Esc</b> Pause</div>
        </div>
      )}

      {/* Demo mode badge */}
      {hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: 18,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(10,12,16,0.82)',
            border: `1px solid ${BRAND.colors.hudGold}`,
            padding: '5px 16px',
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: BRAND.colors.hudGold,
            pointerEvents: 'none',
            zIndex: 30,
          }}
        >
          {hud.demoLabel}
        </div>
      )}

      {/* Context prompt */}
      {hud.contextPrompt && !hud.demoMode && (
        <div
          style={{
            position: 'fixed',
            top: hud.helpTimer > 0 ? 136 : 20,
            left: 20,
            background: 'rgba(10, 12, 16, 0.82)',
            padding: '7px 14px',
            borderRadius: 3,
            fontSize: 14,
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
          <div className="hud-condensed text-outline" style={{ fontSize: 56, fontWeight: 800, color: '#fff', letterSpacing: '0.06em' }}>
            {hud.titleCard.title}
          </div>
          <div className="hud-condensed text-outline" style={{ fontSize: 22, fontWeight: 600, color: BRAND.colors.hudGold }}>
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
              fontSize: 48,
              color: hud.missionOutcome.passed ? BRAND.colors.hudGold : BRAND.colors.hudRed,
            }}
          >
            {hud.missionOutcome.title}
          </div>
          <div className="hud-condensed" style={{ fontSize: 22, color: '#e6e8ec', marginTop: 4 }}>
            {hud.missionOutcome.reason}
          </div>
          {hud.missionOutcome.passed && (
            <div
              style={{
                display: 'inline-flex',
                gap: 32,
                marginTop: 14,
                fontSize: 18,
                fontWeight: 600,
              }}
            >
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
            background: 'rgba(20, 22, 26, 0.45)',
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
                fontSize: 64,
                color: hud.phase === 'wasted' ? BRAND.colors.hudRed : BRAND.colors.hudBlue,
              }}
            >
              {hud.phase === 'wasted' ? BRAND.words.wasted : BRAND.words.busted}
            </div>
          </div>
        </div>
      )}

      {/* Bottom objective subtitle with coloured keywords */}
      {hud.subtitle.length > 0 && hud.phase === 'playing' && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            maxWidth: '58vw',
            textAlign: 'center',
            pointerEvents: 'none',
            zIndex: 24,
          }}
        >
          <span
            className="text-outline"
            style={{
              fontSize: 20,
              fontWeight: 600,
              lineHeight: 1.3,
              background: 'rgba(0,0,0,0.38)',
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
