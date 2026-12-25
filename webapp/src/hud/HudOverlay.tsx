import type { MenuTab } from '../game/brand';
import type { HudSnapshot, SettingsState, Vec2 } from '../game/types';
import { Banners } from './Banners';
import { PauseMenu } from './PauseMenu';
import { Radar } from './Radar';
import { TopRightHud } from './TopRightHud';
import { TouchControls, type TouchInputState } from './TouchControls';

interface HudOverlayProps {
  hud: HudSnapshot;
  isMobile: boolean;
  touchRef: React.MutableRefObject<TouchInputState>;
  onClosePause: () => void;
  onTabChange: (tab: MenuTab) => void;
  onSetWaypoint: (pt: Vec2 | null) => void;
  onUpdateSettings: (patch: Partial<SettingsState>) => void;
  onNewGame: () => void;
  onMobileEnterExit: () => void;
  onMobileSwitchWeapon: () => void;
  onMobilePause: () => void;
}

export function HudOverlay({
  hud,
  isMobile,
  touchRef,
  onClosePause,
  onTabChange,
  onSetWaypoint,
  onUpdateSettings,
  onNewGame,
  onMobileEnterExit,
  onMobileSwitchWeapon,
  onMobilePause,
}: HudOverlayProps) {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 10 }}>
      {hud.phase !== 'paused' && (
        <>
          <Radar hud={hud} isMobile={isMobile} />
          <TopRightHud hud={hud} />

          {/* Bottom-right italic vehicle name on entry, then district and street */}
          {!isMobile && (
            <div
              style={{
                position: 'absolute',
                bottom: 22,
                right: 24,
                textAlign: 'right',
                pointerEvents: 'none',
                zIndex: 20,
              }}
            >
              {hud.vehicleName && (hud.vehicleLabelTimer > 0 || hud.inVehicle) && (
                <div
                  className="hud-condensed text-outline"
                  style={{
                    fontSize: 28,
                    fontStyle: 'italic',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1.05,
                  }}
                >
                  {hud.vehicleName}
                </div>
              )}
              <div
                className="hud-condensed text-outline"
                style={{ fontSize: 19, fontWeight: 600, color: 'rgba(255,255,255,0.88)', lineHeight: 1.15 }}
              >
                {hud.streetName}
              </div>
              <div
                className="hud-condensed text-outline"
                style={{ fontSize: 22, fontWeight: 700, color: '#ffffff', lineHeight: 1.05 }}
              >
                {hud.districtName}
              </div>
            </div>
          )}

          <Banners hud={hud} />

          {isMobile && hud.phase === 'playing' && (
            <TouchControls
              touchRef={touchRef}
              inVehicle={hud.inVehicle}
              onEnterExit={onMobileEnterExit}
              onSwitchWeapon={onMobileSwitchWeapon}
              onPause={onMobilePause}
            />
          )}
        </>
      )}

      {hud.phase === 'paused' && (
        <div style={{ pointerEvents: 'auto' }}>
          <PauseMenu
            hud={hud}
            onClose={onClosePause}
            onTabChange={onTabChange}
            onSetWaypoint={onSetWaypoint}
            onUpdateSettings={onUpdateSettings}
            onNewGame={onNewGame}
          />
        </div>
      )}
    </div>
  );
}
