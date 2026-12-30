import { useRef } from 'react';

export interface TouchInputState {
  useDoor?:boolean;
  buildingDoor?:boolean;
  moveX: number;
  moveY: number;
  jumpBrake: boolean;
  hit: boolean;
  lookDeltaX: number;
  lookDeltaY: number;
}

interface TouchControlsProps {
  touchRef: React.MutableRefObject<TouchInputState>;
  inVehicle: boolean;
  onEnterExit: () => void;
  onSwitchWeapon: () => void;
  onPause: () => void;
}

export function TouchControls({ touchRef, inVehicle, onEnterExit, onSwitchWeapon, onPause }: TouchControlsProps) {
  const stickOrigin = useRef<{ x: number; y: number } | null>(null);
  const lookLast = useRef<{ x: number; y: number } | null>(null);

  const btnStyle: React.CSSProperties = {
    width: 58,
    height: 58,
    borderRadius: '50%',
    border: '2px solid rgba(255,255,255,0.45)',
    background: 'rgba(10,12,16,0.62)',
    color: '#fff',
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.04em',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    touchAction: 'none',
  };

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 30 }}>
      {/* Right half drag-to-look area */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          right: 0,
          width: '50%',
          height: '62%',
          pointerEvents: 'auto',
          touchAction: 'none',
        }}
        onPointerDown={(e) => {
          lookLast.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!lookLast.current) return;
          touchRef.current.lookDeltaX += (e.clientX - lookLast.current.x) * 0.006;
          touchRef.current.lookDeltaY += (e.clientY - lookLast.current.y) * 0.005;
          lookLast.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => {
          lookLast.current = null;
        }}
        onPointerCancel={() => {
          lookLast.current = null;
        }}
      />

      {/* Pause button */}
      <button
        onClick={onPause}
        style={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'auto',
          background: 'rgba(10,12,16,0.72)',
          border: '1px solid rgba(255,255,255,0.4)',
          color: '#fff',
          borderRadius: 6,
          padding: '6px 14px',
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        PAUSE
      </button>

      {/* Left virtual thumbstick */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          width: 112,
          height: 112,
          borderRadius: '50%',
          border: '2px solid rgba(255,255,255,0.35)',
          background: 'rgba(10,12,16,0.45)',
          pointerEvents: 'auto',
          touchAction: 'none',
        }}
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          stickOrigin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!stickOrigin.current) return;
          const dx = (e.clientX - stickOrigin.current.x) / 42;
          const dy = (e.clientY - stickOrigin.current.y) / 42;
          const mag = Math.hypot(dx, dy);
          touchRef.current.moveX = mag > 1 ? dx / mag : dx;
          touchRef.current.moveY = mag > 1 ? dy / mag : dy;
        }}
        onPointerUp={() => {
          stickOrigin.current = null;
          touchRef.current.moveX = 0;
          touchRef.current.moveY = 0;
        }}
        onPointerCancel={() => {
          stickOrigin.current = null;
          touchRef.current.moveX = 0;
          touchRef.current.moveY = 0;
        }}
      />

      {/* Right action buttons */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          right: 20,
          display: 'grid',
          gridTemplateColumns: '58px 58px',
          gap: 12,
          pointerEvents: 'auto',
        }}
      >
        <button style={btnStyle} onClick={()=>{touchRef.current.useDoor=true}}>E</button>
        <button style={btnStyle} onClick={()=>{touchRef.current.buildingDoor=true}}>B</button>
        <button style={btnStyle} onClick={onEnterExit}>
          {inVehicle ? 'EXIT' : 'CAR'}
        </button>
        <button style={btnStyle} onClick={onSwitchWeapon}>
          GUN
        </button>
        <button
          style={btnStyle}
          onPointerDown={() => { touchRef.current.jumpBrake = true; }}
          onPointerUp={() => { touchRef.current.jumpBrake = false; }}
          onPointerCancel={() => { touchRef.current.jumpBrake = false; }}
        >
          {inVehicle ? 'BRAKE' : 'JUMP'}
        </button>
        <button
          style={{ ...btnStyle, background: 'rgba(200,38,46,0.72)' }}
          onPointerDown={() => { touchRef.current.hit = true; }}
          onPointerUp={() => { touchRef.current.hit = false; }}
          onPointerCancel={() => { touchRef.current.hit = false; }}
        >
          HIT
        </button>
      </div>
    </div>
  );
}
