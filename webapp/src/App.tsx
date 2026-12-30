import { useEffect, useRef, useState } from 'react';
import { SoundEngine } from './audio/SoundEngine';
import type { MenuTab } from './game/brand';
import { GameEngine } from './game/engine';
import type { GenderId, HairId, HudSnapshot, InputState, SaveData, SettingsState, Vec2 } from './game/types';
import { HudOverlay } from './hud/HudOverlay';
import type { TouchInputState } from './hud/TouchControls';
import { GameRenderer } from './renderer/GameRenderer';

const SAVE_KEY = 'palmera_city_gta_save_v3';

function loadSave(ignore: boolean): SaveData | null {
  if (ignore) return null;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SaveData;
  } catch {
    return null;
  }
}

function writeSave(data: SaveData): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function detectInitialMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const narrow = window.innerWidth <= 768;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  return narrow || (coarse && window.innerWidth <= 960);
}

export default function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const soundRef = useRef<SoundEngine | null>(null);
  const touchRef = useRef<TouchInputState>({
    moveX: 0,
    moveY: 0,
    jumpBrake: false,
    hit: false,
    lookDeltaX: 0,
    lookDeltaY: 0,
  });
  const queuedButtonsRef = useRef({
    interact: false,
    switchWeapon: false,
    reload: false,
    pause: false,
  });

  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(detectInitialMobile);
  const [muted, setMuted] = useState<boolean>(false);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(detectInitialMobile());
    };
    const onTouchStart = () => {
      if (window.innerWidth <= 960) setIsMobile(true);
    };
    const onMousePointer = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && window.innerWidth > 768) {
        setIsMobile(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('pointerdown', onMousePointer, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('pointerdown', onMousePointer);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const demoMode = params.get('demo') === '1';
    const hourParam = params.get('hour');
    const startHour = hourParam !== null ? parseFloat(hourParam) : undefined;
    const menuParam = params.get('menu');
    const initialMenuTab: MenuTab | null = menuParam === 'map' ? 'MAP' : null;
    const fresh = params.get('fresh') === '1';

    const engine = new GameEngine({
      demoMode,
      startHour,
      initialMenuTab,
      saved: loadSave(fresh || demoMode),
    });
    engineRef.current = engine;

    const sound = new SoundEngine();
    sound.setVolume(engine.settings.volume);
    soundRef.current = sound;

    const renderer = new GameRenderer(container, engine);
    setHud(engine.getHudSnapshot());

    const keys = new Set<string>();
    const edge = {
      interact: false,
      attack: false,
      switchWeapon: false,
      selectWeaponSlot: null as number | null,
      dodge: false,
      doorToggle: false, useDoor:false, buildingDoor:false,
      reload: false,
      cameraCycle: false,
      map: false,
      pause: false,
      lookYaw: 0,
      lookPitch: 0,
    };
    let mouseDown = false;
    let dragging = false;
    let lastDragX = 0;
    let lastDragY = 0;

    const unlockAudio = () => sound.unlock();

    const onKeyDown = (e: KeyboardEvent) => {
      unlockAudio();
      const code = e.code;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
        e.preventDefault();
      }
      if (!keys.has(code)) {
        if (code === 'KeyF') edge.interact = true;
        if (code === 'KeyJ') edge.attack = true;
        if (code === 'KeyQ') edge.switchWeapon = true;
        if (code === 'KeyR') edge.reload = true;
        if (code === 'KeyC') edge.dodge = true;
        if(code==='KeyE') edge.useDoor=true;
        if(code==='KeyB') edge.buildingDoor=true;
        if (code === 'KeyK') edge.doorToggle = true;
        if (code === 'KeyV') edge.cameraCycle = true;
        if (code === 'KeyM') edge.map = true;
        if (code === 'Escape') edge.pause = true;
        if (code === 'KeyO' && (engine.phase === 'playing' || engine.phase === 'paused')) {
          if (engine.phase === 'paused' && engine.menuTab === 'WARDROBE') {
            engine.setPaused(false);
          } else {
            engine.setMenuTab('WARDROBE');
            engine.setPaused(true);
          }
          setHud(engine.getHudSnapshot());
        }
        if (code.startsWith('Digit')) {
          const n = parseInt(code.slice(5), 10);
          if (n >= 1 && n <= 8) edge.selectWeaponSlot = n;
        }
        if (code === 'KeyN') {
          const next = !sound.isMuted();
          sound.setMuted(next);
          setMuted(next);
        }
      }
      keys.add(code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.target !== renderer.renderer.domElement) return;
      unlockAudio();
      if (engine.phase === 'playing') {
        mouseDown = true;
        edge.attack = true;
        dragging = true;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        if (document.pointerLockElement !== renderer.renderer.domElement && renderer.renderer.domElement.requestPointerLock) {
          try {
            const p = renderer.renderer.domElement.requestPointerLock() as unknown as Promise<void> | undefined;
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch {
            // Pointer lock may fail in automated/sandboxed browsers; drag still works.
          }
        }
      }
    };

    const onMouseUp = () => {
      mouseDown = false;
      dragging = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (engine.phase !== 'playing') return;
      const sens = engine.settings.mouseSensitivity * 0.0028;
      if (document.pointerLockElement === renderer.renderer.domElement) {
        edge.lookYaw += e.movementX * sens;
        edge.lookPitch += e.movementY * sens;
      } else if (dragging) {
        edge.lookYaw += (e.clientX - lastDragX) * sens * 1.4;
        edge.lookPitch += (e.clientY - lastDragY) * sens * 1.4;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };

    const onWindowBlur = () => {
      keys.clear();
      mouseDown = false;
      dragging = false;
    };

    const onBeforeUnload = () => {
      if (!demoMode) writeSave(engine.getSaveData());
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('beforeunload', onBeforeUnload);

    let rafId = 0;
    let lastTime = performance.now();
    let hudTimer = 0;
    let saveTimer = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const touch = touchRef.current;
      const qb = queuedButtonsRef.current;

      const kbFwd = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      const kbRight = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);

      const input: InputState = {
        forward: kbFwd !== 0 ? kbFwd : -touch.moveY,
        right: kbRight !== 0 ? kbRight : touch.moveX,
        sprint: keys.has('ShiftLeft') || keys.has('ShiftRight'),
        jumpOrBrake: keys.has('Space') || touch.jumpBrake,
        interactPressed: edge.interact || qb.interact,
        attackHeld: mouseDown || keys.has('KeyJ') || touch.hit,
        attackPressed: edge.attack,
        switchWeaponPressed: edge.switchWeapon || qb.switchWeapon,
        selectWeaponSlot: edge.selectWeaponSlot,
        blockHeld: keys.has('KeyG'),
        dodgePressed: edge.dodge,
        doorTogglePressed: edge.doorToggle, useDoor:edge.useDoor||touch.useDoor, buildingDoor:edge.buildingDoor||touch.buildingDoor,
        reloadPressed: edge.reload || qb.reload,
        hornHeld: keys.has('KeyH'),
        cameraCyclePressed: edge.cameraCycle,
        mapPressed: edge.map,
        pausePressed: edge.pause || qb.pause,
        lookYawDelta: edge.lookYaw + touch.lookDeltaX,
        lookPitchDelta: edge.lookPitch + touch.lookDeltaY,
      };

      edge.interact = false;
      edge.attack = false;
      edge.switchWeapon = false;
      edge.selectWeaponSlot = null;
      edge.dodge = false;
      edge.doorToggle = edge.useDoor = edge.buildingDoor = false;
      edge.reload = false;
      edge.cameraCycle = false;
      edge.map = false;
      edge.pause = false;
      edge.lookYaw = 0;
      edge.lookPitch = 0;
      touch.useDoor=touch.buildingDoor=false;
      touch.lookDeltaX = 0;
      touch.lookDeltaY = 0;
      qb.interact = false;
      qb.switchWeapon = false;
      qb.reload = false;
      qb.pause = false;

      const prevPhase = engine.phase;
      engine.advance(dt, input);

      if (engine.phase === 'paused' && prevPhase !== 'paused' && document.pointerLockElement) {
        try {
          document.exitPointerLock();
        } catch {
          // ignore
        }
      }

      const events = engine.drainEvents();
      if (events.length > 0) sound.playEvents(events);
      const activeVeh =
        engine.player.inVehicleId !== null
          ? engine.vehicles.find((v) => v.id === engine.player.inVehicleId) ?? null
          : null;
      let sirenNear = 0;
      if (engine.wanted.stars > 0) {
        for (const v of engine.vehicles) {
          if (v.sirenOn && !v.wrecked) {
            const d = Math.hypot(v.x - engine.player.x, v.z - engine.player.z);
            sirenNear = Math.max(sirenNear, Math.max(0, 1 - d / 110));
          }
        }
      }
      const skidIntensity = activeVeh
        ? (() => {
            const sinY = Math.sin(activeVeh.yaw);
            const cosY = Math.cos(activeVeh.yaw);
            const lat = Math.abs(activeVeh.vx * cosY - activeVeh.vz * sinY);
            return Math.max(0, Math.min(1, (lat - 2.2) / 7.0 + (input.jumpOrBrake && Math.abs(activeVeh.speed) > 6 ? 0.55 : 0)));
          })()
        : 0;
      sound.updateContinuous(
        Boolean(activeVeh),
        activeVeh ? Math.abs(activeVeh.speed) : 0,
        skidIntensity,
        sirenNear,
        dt,
        engine.phase === 'paused',
      );

      renderer.render(engine);

      hudTimer += dt;
      if (hudTimer >= 0.05 || events.length > 0 || prevPhase !== engine.phase) {
        hudTimer = 0;
        setHud(engine.getHudSnapshot());
      }

      saveTimer += dt;
      if (saveTimer >= 2.5) {
        saveTimer = 0;
        if (!demoMode) writeSave(engine.getSaveData());
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('beforeunload', onBeforeUnload);
      if (!demoMode) writeSave(engine.getSaveData());
      sound.dispose();
      renderer.dispose();
    };
  }, []);

  const handleToggleMute = () => {
    const s = soundRef.current;
    if (!s) return;
    s.unlock();
    const next = !s.isMuted();
    s.setMuted(next);
    setMuted(next);
  };

  const handleClosePause = () => {
    engineRef.current?.setPaused(false);
    setHud(engineRef.current?.getHudSnapshot() ?? null);
  };

  const handleTabChange = (tab: MenuTab) => {
    engineRef.current?.setMenuTab(tab);
    setHud(engineRef.current?.getHudSnapshot() ?? null);
  };

  const handleSetWaypoint = (pt: Vec2 | null) => {
    engineRef.current?.setWaypoint(pt);
    setHud(engineRef.current?.getHudSnapshot() ?? null);
  };

  const handleUpdateSettings = (patch: Partial<SettingsState>) => {
    if (!engineRef.current) return;
    engineRef.current.updateSettings(patch);
    if (patch.volume !== undefined) {
      soundRef.current?.setVolume(patch.volume);
    }
    writeSave(engineRef.current.getSaveData());
    setHud(engineRef.current?.getHudSnapshot() ?? null);
  };

  const handleUpdateAppearance = (patch: {
    gender?: GenderId;
    hairStyle?: HairId;
    outfitId?: string;
    shirtColor?: string;
    pantsColor?: string;
    garmentColor?: string;
    skinColor?: string;
    hairColor?: string;
  }) => {
    if (!engineRef.current) return;
    engineRef.current.updateAppearance(patch);
    writeSave(engineRef.current.getSaveData());
    setHud(engineRef.current.getHudSnapshot());
  };

  const handleNewGame = () => {
    if (!engineRef.current) return;
    engineRef.current.resetNewGame();
    writeSave(engineRef.current.getSaveData());
    setHud(engineRef.current?.getHudSnapshot() ?? null);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      {hud && (
        <HudOverlay
          hud={hud}
          isMobile={isMobile}
          muted={muted}
          touchRef={touchRef}
          onToggleMute={handleToggleMute}
          onClosePause={handleClosePause}
          onTabChange={handleTabChange}
          onSetWaypoint={handleSetWaypoint}
          onUpdateSettings={handleUpdateSettings}
          onUpdateAppearance={handleUpdateAppearance}
          onNewGame={handleNewGame}
          onMobileEnterExit={() => {
            soundRef.current?.unlock();
            queuedButtonsRef.current.interact = true;
          }}
          onMobileSwitchWeapon={() => {
            soundRef.current?.unlock();
            queuedButtonsRef.current.switchWeapon = true;
          }}
          onMobilePause={() => {
            soundRef.current?.unlock();
            queuedButtonsRef.current.pause = true;
          }}
        />
      )}
    </div>
  );
}
