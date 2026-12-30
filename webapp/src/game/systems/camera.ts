import { clamp, lerp, lerpAngle } from '../math';
import type { AABB, CameraState, GamePhase, PlayerState, VehicleState } from '../types';
import { getGroundHeight } from '../world/noise';

export function updateCamera(
  cam: CameraState,
  player: PlayerState,
  vehicle: VehicleState | null,
  phase: GamePhase,
  lookYawDelta: number,
  lookPitchDelta: number,
  invertLook: boolean,
  dt: number,
  colliders: AABB[],
): void {
  const inv = invertLook ? -1 : 1;

  // Wasted / Busted crane shot over the body
  if (phase === 'wasted' || phase === 'busted') {
    cam.yaw += dt * 0.28;
    const dist = phase === 'wasted' ? 11.5 : 6.2;
    const height = phase === 'wasted' ? 8.5 : 2.6;
    const tx = player.x + Math.sin(cam.yaw) * dist;
    const tz = player.z + Math.cos(cam.yaw) * dist;
    const ty = player.y + height;
    cam.x = lerp(cam.x, tx, clamp(dt * 3, 0, 1));
    cam.y = lerp(cam.y, ty, clamp(dt * 3, 0, 1));
    cam.z = lerp(cam.z, tz, clamp(dt * 3, 0, 1));
    cam.lookX = lerp(cam.lookX, player.x, clamp(dt * 5, 0, 1));
    cam.lookY = lerp(cam.lookY, player.y + 0.8, clamp(dt * 5, 0, 1));
    cam.lookZ = lerp(cam.lookZ, player.z, clamp(dt * 5, 0, 1));
    cam.fov = lerp(cam.fov, 48, dt * 3);
    cam.shake = 0;
    return;
  }

  cam.yaw -= lookYawDelta;
  cam.pitch = clamp(cam.pitch + lookPitchDelta * inv, -0.35, 0.92);

  if (cam.shake > 0) cam.shake = Math.max(0, cam.shake - dt * 2.8);
  const shakeX = cam.shake > 0 ? Math.sin(cam.yaw * 17 + cam.shake * 55) * cam.shake * 0.28 : 0;
  const shakeY = cam.shake > 0 ? Math.cos(cam.pitch * 23 + cam.shake * 47) * cam.shake * 0.22 : 0;

  let targetDist = 6.2;
  let targetHeight = 2.6;
  let targetFov = 58;
  let anchorX = player.x;
  let anchorY = player.y + 1.55;
  let anchorZ = player.z;

  const distMult = cam.distanceMode === 0 ? 0.78 : cam.distanceMode === 2 ? 1.32 : 1.0;

  if (vehicle) {
    anchorX = vehicle.x;
    anchorY = vehicle.y + 1.65;
    anchorZ = vehicle.z;
    const speedNorm = clamp(Math.abs(vehicle.speed) / 30, 0, 1);
    targetDist = (8.2 + speedNorm * 4.4) * distMult;
    targetHeight = (3.1 + speedNorm * 0.8) * Math.max(0.85, distMult);
    targetFov = 58 + speedNorm * 14;

    // Auto swing camera behind moving vehicle when user isn't actively orbiting
    if (Math.abs(lookYawDelta) < 0.0005 && Math.abs(vehicle.speed) > 1.2) {
      const behindYaw = vehicle.speed >= 0 ? vehicle.yaw + Math.PI : vehicle.yaw;
      cam.yaw = lerpAngle(cam.yaw, behindYaw, clamp(dt * (2.6 + speedNorm * 2.5), 0, 1));
    }
    cam.pitch = lerp(cam.pitch, 0.16, clamp(dt * 1.4, 0, 1));
  } else {
    targetDist = 5.6 * distMult;
    targetHeight = 2.15 * Math.max(0.9, distMult);
    // Over-the-shoulder right shift when pistol is drawn so the center reticle clears the player's head!
    if (player.weapon === 'pistol') {
      const rightX = Math.cos(cam.yaw);
      const rightZ = -Math.sin(cam.yaw);
      anchorX += rightX * 0.72;
      anchorZ += rightZ * 0.72;
      anchorY += 0.14;
      targetDist = 4.2 * Math.max(0.85, distMult);
      targetFov = player.lockTargetId !== null ? 48 : 53;
    } else {
      targetFov = 58;
    }
  }

  // Camera sits along (+sin(yaw), +sin(pitch), +cos(yaw)) looking back toward (-sin(yaw), -, -cos(yaw))
  const cosP = Math.cos(cam.pitch);
  const dirX = Math.sin(cam.yaw) * cosP;
  const dirY = Math.sin(cam.pitch);
  const dirZ = Math.cos(cam.yaw) * cosP;

  // Raycast pullback against static building colliders so camera never clips inside walls
  let finalDist = targetDist;
  const steps = 12;
  for (let s = 1; s <= steps; s++) {
    const t = (s / steps) * targetDist;
    const sx = anchorX + dirX * t;
    const sy = anchorY + dirY * t + (targetHeight - 1.8) * (s / steps) * 0.3;
    const sz = anchorZ + dirZ * t;
    let blocked = false;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (c.kind === 'prop') continue;
      if (sy > c.height + 0.4) continue;
      if (sx > c.minX - 0.35 && sx < c.maxX + 0.35 && sz > c.minZ - 0.35 && sz < c.maxZ + 0.35) {
        blocked = true;
        break;
      }
    }
    if (blocked) {
      finalDist = Math.max(1.8, t - 0.5);
      break;
    }
  }

  const desiredX = anchorX + dirX * finalDist;
  const camGround = getGroundHeight(desiredX, anchorZ + dirZ * finalDist);
  const desiredY = Math.max(anchorY + dirY * finalDist + (targetHeight - 1.8) * 0.28, camGround + 1.35);
  const desiredZ = anchorZ + dirZ * finalDist;

  const posBlend = clamp(dt * (vehicle ? 11 : 14), 0, 1);
  cam.x = lerp(cam.x, desiredX, posBlend) + shakeX;
  cam.y = lerp(cam.y, desiredY, posBlend) + shakeY;
  cam.z = lerp(cam.z, desiredZ, posBlend);

  cam.lookX = lerp(cam.lookX, anchorX, clamp(dt * 18, 0, 1));
  cam.lookY = lerp(cam.lookY, anchorY, clamp(dt * 18, 0, 1));
  cam.lookZ = lerp(cam.lookZ, anchorZ, clamp(dt * 18, 0, 1));
  cam.fov = lerp(cam.fov, targetFov, clamp(dt * 5, 0, 1));
}
