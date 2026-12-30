import { CITY_CAR_BOUNDS, WATER_EDGES, WORLD_BOUNDS } from '../data/city';
import { VEHICLE_SPECS } from '../data/vehicles';
import { clamp, lerp, pushCircleOutOfAABB } from '../math';
import type { AABB, GameEvent, VehicleState } from '../types';
import { getGroundHeight, getSurfaceKind, sampleSuspensionBump } from '../world/noise';

export interface VehicleInput {
  throttle: number;  // -1..1
  steer: number;     // -1 left, +1 right
  handbrake: boolean;
  horn: boolean;
}

export function stepVehiclePhysics(
  v: VehicleState,
  input: VehicleInput,
  dt: number,
  colliders: AABB[],
  emit: (e: GameEvent) => void,
  isPlayerDriven: boolean,
): number {
  const spec = VEHICLE_SPECS[v.kind];
  v.hitFlash = Math.max(0, v.hitFlash - dt * 4);
  v.hornOn = !v.wrecked && input.horn;

  const sinY = Math.sin(v.yaw);
  const cosY = Math.cos(v.yaw);
  const fx = sinY;
  const fz = cosY;
  const rx = cosY;
  const rz = -sinY;

  const surface = getSurfaceKind(v.x, v.z);
  const inRiver = surface === 'river';
  const surfDrag = inRiver ? 16.0 : surface === 'sand' ? 9.5 : surface === 'grass' || surface === 'park' ? 6.8 : 4.8;
  const surfGripScale = inRiver ? 0.35 : surface === 'sand' ? 0.62 : surface === 'grass' || surface === 'park' ? 0.78 : 1.0;

  let forwardV = v.vx * fx + v.vz * fz;
  let lateralV = v.vx * rx + v.vz * rz;

  // 4-corner wheel contact heights (guarantees parked & driven cars stay naturally flush on roads, curbs, hills & bridges!)
  const wheelBaseHalf = spec.length * 0.34;
  const trackHalf = spec.width * 0.43;
  const hFL = getGroundHeight(v.x + fx * wheelBaseHalf - rx * trackHalf, v.z + fz * wheelBaseHalf - rz * trackHalf);
  const hFR = getGroundHeight(v.x + fx * wheelBaseHalf + rx * trackHalf, v.z + fz * wheelBaseHalf + rz * trackHalf);
  const hRL = getGroundHeight(v.x - fx * wheelBaseHalf - rx * trackHalf, v.z - fz * wheelBaseHalf - rz * trackHalf);
  const hRR = getGroundHeight(v.x - fx * wheelBaseHalf + rx * trackHalf, v.z - fz * wheelBaseHalf + rz * trackHalf);

  const frontY = (hFL + hFR) * 0.5;
  const rearY = (hRL + hRR) * 0.5;
  const leftY = (hFL + hRL) * 0.5;
  const rightY = (hFR + hRR) * 0.5;
  const meanWheelY = (hFL + hFR + hRL + hRR) * 0.25;
  const slopeGrade = (frontY - rearY) / Math.max(0.5, wheelBaseHalf * 2);

  if (!v.wrecked) {
    const throttle = clamp(input.throttle, -1, 1);
    // FIXED STEERING VISUAL SIGN: Right-hand Y-up (+Z forward, +X left) means RIGHT turn (input.steer > 0) = NEGATIVE rotation.y!
    const steerTarget = -clamp(input.steer, -1, 1) * 0.56;
    v.steerAngle = lerp(v.steerAngle, steerTarget, clamp(dt * 12, 0, 1));

    const surfaceAccelScale = inRiver ? 0.32 : surface === 'sand' ? 0.78 : surface === 'grass' ? 0.88 : 1.0;
    if (throttle > 0.05) {
      if (forwardV < -0.5) forwardV += spec.brake * throttle * dt;
      else forwardV += spec.accel * surfaceAccelScale * throttle * dt;
    } else if (throttle < -0.05) {
      if (forwardV > 0.5) forwardV += spec.brake * throttle * dt;
      else forwardV += spec.accel * 0.65 * surfaceAccelScale * throttle * dt;
    } else {
      forwardV -= Math.sign(forwardV) * Math.min(Math.abs(forwardV), surfDrag * dt);
    }

    // Authentic hill & mountain slope gravity (downhill speeds up, steep climbs demand torque!)
    forwardV -= clamp(slopeGrade, -0.55, 0.55) * 11.5 * dt;

    if (input.handbrake) {
      forwardV -= Math.sign(forwardV) * Math.min(Math.abs(forwardV), spec.brake * 0.9 * dt);
    }

    const surfMaxSpeed = inRiver
      ? spec.maxSpeed * 0.28
      : surface === 'sand'
        ? spec.maxSpeed * 0.72
        : surface === 'grass'
          ? spec.maxSpeed * 0.85
          : spec.maxSpeed;
    forwardV = clamp(forwardV, -spec.reverseSpeed, surfMaxSpeed);

    const speedFactor = clamp(Math.abs(forwardV) / 5.5, 0, 1);
    const highSpeedTame = 1 - clamp((Math.abs(forwardV) - 18) / 30, 0, 0.42);
    const dirSign = forwardV >= -0.2 ? 1 : -1;
    const driftBoost = input.handbrake && Math.abs(forwardV) > 4 ? 1.48 : 1.0;
    const yawRate = -input.steer * spec.turnRate * speedFactor * highSpeedTame * driftBoost * dirSign;
    v.yaw += yawRate * dt;

    const baseGrip = spec.driftGrip * surfGripScale;
    const grip = input.handbrake ? baseGrip * 0.25 : baseGrip;
    lateralV *= Math.pow(1 - grip, dt * 8.5);

    const slopePitch = clamp(Math.atan2(rearY - frontY, wheelBaseHalf * 2), -0.5, 0.5);
    const slopeRoll = clamp(Math.atan2(rightY - leftY, trackHalf * 2), -0.45, 0.45);
    const speedNorm = clamp(Math.abs(forwardV) / 22, 0, 1);
    const bump = sampleSuspensionBump(v.x, v.z, surface) * speedNorm;
    const bumpRoll = sampleSuspensionBump(v.x + 1.3, v.z - 0.9, surface) * speedNorm * 0.7;

    const targetRoll = clamp(
      slopeRoll + input.steer * (forwardV / spec.maxSpeed) * (input.handbrake ? 0.14 : 0.08) + bumpRoll,
      -0.48,
      0.48,
    );
    const targetPitch = clamp(
      slopePitch - throttle * 0.04 + (input.handbrake ? 0.04 : 0) + bump * 0.85,
      -0.5,
      0.5,
    );
    v.bodyRoll = lerp(v.bodyRoll, targetRoll, clamp(dt * 11, 0, 1));
    v.bodyPitch = lerp(v.bodyPitch, targetPitch, clamp(dt * 11, 0, 1));
  } else {
    forwardV *= Math.max(0, 1 - dt * 2.5);
    lateralV *= Math.max(0, 1 - dt * 4);
    const slopePitch = clamp(Math.atan2(rearY - frontY, wheelBaseHalf * 2), -0.5, 0.5);
    const slopeRoll = clamp(Math.atan2(rightY - leftY, trackHalf * 2), -0.45, 0.45);
    v.bodyRoll = lerp(v.bodyRoll, slopeRoll, dt * 6);
    v.bodyPitch = lerp(v.bodyPitch, slopePitch, dt * 6);
    v.sirenOn = false;
  }

  const nSin = Math.sin(v.yaw);
  const nCos = Math.cos(v.yaw);
  v.vx = nSin * forwardV + nCos * lateralV;
  v.vz = nCos * forwardV - nSin * lateralV;
  v.speed = forwardV;

  const prevX = v.x;
  const prevZ = v.z;
  v.x += v.vx * dt;
  v.z += v.vz * dt;
  v.wheelSpin += (forwardV / spec.wheelRadius) * dt;

  // Vertical placement: buoyancy float in river/water, 4-wheel average contact height on roads/curbs/bridges/hills!
  let targetGroundY = Math.max(meanWheelY, getGroundHeight(v.x, v.z) - 0.02);
  if (inRiver) {
    targetGroundY = Math.max(targetGroundY, WATER_EDGES.riverWaterY - 0.35);
    // Gentle downstream current in Palmera River (+Z toward the ocean!)
    v.vz += 2.4 * dt;
  }
  const speedNormY = clamp(Math.abs(v.speed) / 18, 0, 1);
  const suspJolt = sampleSuspensionBump(v.x, v.z, surface) * speedNormY * 0.45;
  const followRate = v.driverType === 'none' && Math.abs(v.speed) < 0.15 ? 24 : targetGroundY > v.y ? 16 : 10;
  v.y = lerp(v.y, Math.max(targetGroundY + suspJolt, -3.5), clamp(dt * followRate, 0, 1));

  // Two-sphere proxy vs static colliders
  let crashImpact = 0;
  const halfLen = spec.length * 0.34;
  const colR = spec.width * 0.48;
  for (let pass = 0; pass < 2; pass++) {
    const offs = pass === 0 ? halfLen : -halfLen;
    const px = v.x + nSin * offs;
    const pz = v.z + nCos * offs;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (Math.abs(px - (c.minX + c.maxX) * 0.5) > (c.maxX - c.minX) * 0.5 + 4) continue;
      if (Math.abs(pz - (c.minZ + c.maxZ) * 0.5) > (c.maxZ - c.minZ) * 0.5 + 4) continue;
      const res = pushCircleOutOfAABB(px, pz, colR, c.minX, c.maxX, c.minZ, c.maxZ);
      if (res.hit) {
        v.x += res.dx;
        v.z += res.dz;
        const nLen = Math.hypot(res.dx, res.dz) || 1;
        const nx = res.dx / nLen;
        const nz = res.dz / nLen;
        const vn = v.vx * nx + v.vz * nz;
        if (vn < 0) {
          crashImpact = Math.max(crashImpact, -vn);
          v.vx -= nx * vn * 1.28;
          v.vz -= nz * vn * 1.28;
          v.vx *= 0.72;
          v.vz *= 0.72;
        }
      }
    }
  }

  const bounds = isPlayerDriven ? WORLD_BOUNDS : CITY_CAR_BOUNDS;
  const pad = 2.5;
  if (v.x < bounds.minX + pad) {
    v.x = bounds.minX + pad;
    if (v.vx < 0) { crashImpact = Math.max(crashImpact, -v.vx * 0.7); v.vx = -v.vx * 0.3; }
  } else if (v.x > bounds.maxX - pad) {
    v.x = bounds.maxX - pad;
    if (v.vx > 0) { crashImpact = Math.max(crashImpact, v.vx * 0.7); v.vx = -v.vx * 0.3; }
  }
  if (v.z < bounds.minZ + pad) {
    v.z = bounds.minZ + pad;
    if (v.vz < 0) { crashImpact = Math.max(crashImpact, -v.vz * 0.7); v.vz = -v.vz * 0.3; }
  } else if (v.z > bounds.maxZ - pad) {
    v.z = bounds.maxZ - pad;
    if (v.vz > 0) { crashImpact = Math.max(crashImpact, v.vz * 0.7); v.vz = -v.vz * 0.3; }
  }

  if (crashImpact > 4.2 && !v.wrecked) {
    const dmg = (crashImpact - 3.5) * (isPlayerDriven ? 1.8 : 0.6);
    v.hp = Math.max(0, v.hp - dmg);
    v.hitFlash = 0.6;
    if (v.hp <= 0) {
      v.wrecked = true;
      v.sirenOn = false;
    }
    if (isPlayerDriven) {
      emit({ type: 'crash', intensity: clamp(crashImpact / 22, 0.2, 1) });
    }
  }

  return Math.hypot(v.x - prevX, v.z - prevZ);
}

export function resolveVehicleCollisions(
  vehicles: VehicleState[],
  playerVehicleId: number | null,
  emit: (e: GameEvent) => void,
): number {
  let playerImpact = 0;
  for (let i = 0; i < vehicles.length; i++) {
    const a = vehicles[i];
    const sa = VEHICLE_SPECS[a.kind];
    const ra = Math.max(sa.width, sa.length * 0.56) * 0.78;
    for (let j = i + 1; j < vehicles.length; j++) {
      const b = vehicles[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const maxD = ra + 2.8;
      if (Math.abs(dx) > maxD || Math.abs(dz) > maxD) continue;
      const sb = VEHICLE_SPECS[b.kind];
      const rb = Math.max(sb.width, sb.length * 0.56) * 0.78;
      const minDist = ra + rb;
      const dSq = dx * dx + dz * dz;
      if (dSq >= minDist * minDist || dSq < 1e-6) continue;
      const d = Math.sqrt(dSq);
      const nx = dx / d;
      const nz = dz / d;
      const overlap = minDist - d;

      const invA = 1 / sa.mass;
      const invB = 1 / sb.mass;
      const invSum = invA + invB;
      a.x -= nx * overlap * (invA / invSum);
      a.z -= nz * overlap * (invA / invSum);
      b.x += nx * overlap * (invB / invSum);
      b.z += nz * overlap * (invB / invSum);

      const rvx = b.vx - a.vx;
      const rvz = b.vz - a.vz;
      const relN = rvx * nx + rvz * nz;
      if (relN < 0) {
        const restitution = 0.25;
        const jImp = (-(1 + restitution) * relN) / invSum;
        a.vx -= nx * jImp * invA;
        a.vz -= nz * jImp * invA;
        b.vx += nx * jImp * invB;
        b.vz += nz * jImp * invB;

        const impact = -relN;
        if (impact > 4.5) {
          if (a.id === playerVehicleId || b.id === playerVehicleId) {
            playerImpact = Math.max(playerImpact, impact);
            emit({ type: 'crash', intensity: clamp(impact / 20, 0.2, 1) });
          }
          if (!a.wrecked) {
            a.hp = Math.max(0, a.hp - impact * 0.8);
            if (a.hp <= 0) a.wrecked = true;
          }
          if (!b.wrecked) {
            b.hp = Math.max(0, b.hp - impact * 0.8);
            if (b.hp <= 0) b.wrecked = true;
          }
        }
      }
    }
  }
  return playerImpact;
}

export function repairAndResprayVehicle(v: VehicleState, newColor: string): void {
  const spec = VEHICLE_SPECS[v.kind];
  v.color = newColor;
  v.hp = spec.hp;
  v.wrecked = false;
  v.hitFlash = 0;
}
