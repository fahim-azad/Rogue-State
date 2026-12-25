import * as THREE from 'three';
import { VEHICLE_SPECS } from '../game/data/vehicles';
import type { PedState, PlayerState, VehicleKind, VehicleState } from '../game/types';

export interface CharacterMesh {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  gun: THREE.Mesh;
  muzzle: THREE.Mesh;
  shadow: THREE.Mesh;
}

export function createCharacterMesh(opts: {
  shirt: string;
  pants: string;
  skin: string;
  hair: string;
  hat?: string;
}): CharacterMesh {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.62, 0.28),
    new THREE.MeshStandardMaterial({ color: opts.shirt, roughness: 0.8 }),
  );
  torso.position.y = 1.05;
  torso.castShadow = true;
  body.add(torso);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.36, 0.36),
    new THREE.MeshStandardMaterial({ color: opts.skin, roughness: 0.7 }),
  );
  head.position.y = 1.56;
  head.castShadow = true;
  body.add(head);

  const hair = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.14, 0.38),
    new THREE.MeshStandardMaterial({ color: opts.hair, roughness: 0.85 }),
  );
  hair.position.set(0, 0.15, -0.02);
  head.add(hair);

  if (opts.hat) {
    const hat = new THREE.Mesh(
      new THREE.BoxGeometry(0.41, 0.1, 0.44),
      new THREE.MeshStandardMaterial({ color: opts.hat, roughness: 0.7 }),
    );
    hat.position.set(0, 0.2, 0.04);
    head.add(hat);
  }

  const armMat = new THREE.MeshStandardMaterial({ color: opts.shirt, roughness: 0.8 });
  const armGeo = new THREE.BoxGeometry(0.18, 0.56, 0.18);
  armGeo.translate(0, -0.22, 0);
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.36, 1.32, 0);
  body.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(0.36, 1.32, 0);
  body.add(rightArm);

  const gun = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.12, 0.3),
    new THREE.MeshStandardMaterial({ color: '#1c1f24', metalness: 0.6, roughness: 0.4 }),
  );
  gun.position.set(0, -0.45, 0.16);
  gun.visible = false;
  rightArm.add(gun);

  const muzzle = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#ffe57f' }),
  );
  muzzle.position.set(0, -0.45, 0.36);
  muzzle.visible = false;
  rightArm.add(muzzle);

  const legMat = new THREE.MeshStandardMaterial({ color: opts.pants, roughness: 0.85 });
  const legGeo = new THREE.BoxGeometry(0.21, 0.68, 0.22);
  legGeo.translate(0, -0.34, 0);
  const leftLeg = new THREE.Mesh(legGeo, legMat);
  leftLeg.position.set(-0.14, 0.72, 0);
  body.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, legMat);
  rightLeg.position.set(0.14, 0.72, 0);
  body.add(rightLeg);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 12),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  return { root, body, head, leftArm, rightArm, leftLeg, rightLeg, gun, muzzle, shadow };
}

export function poseCharacterMesh(
  mesh: CharacterMesh,
  pose: PedState['pose'] | PlayerState['pose'],
  walkPhase: number,
  showGun: boolean,
  muzzleFlash = false,
): void {
  mesh.body.rotation.set(0, 0, 0);
  mesh.body.position.set(0, 0, 0);
  mesh.leftArm.rotation.set(0, 0, 0);
  mesh.rightArm.rotation.set(0, 0, 0);
  mesh.leftLeg.rotation.set(0, 0, 0);
  mesh.rightLeg.rotation.set(0, 0, 0);
  mesh.gun.visible = showGun;
  mesh.muzzle.visible = muzzleFlash;

  if (pose === 'walk' || pose === 'run' || pose === 'flee') {
    const amp = pose === 'walk' ? 0.55 : 0.95;
    const s = Math.sin(walkPhase) * amp;
    mesh.leftLeg.rotation.x = s;
    mesh.rightLeg.rotation.x = -s;
    mesh.leftArm.rotation.x = -s * 0.85;
    mesh.rightArm.rotation.x = showGun ? -Math.PI * 0.48 : s * 0.85;
    mesh.body.position.y = Math.abs(Math.cos(walkPhase)) * 0.05;
  } else if (pose === 'jump') {
    mesh.leftLeg.rotation.x = -0.35;
    mesh.rightLeg.rotation.x = 0.35;
    mesh.leftArm.rotation.x = -0.7;
    mesh.rightArm.rotation.x = -0.7;
  } else if (pose === 'punch') {
    mesh.rightArm.rotation.x = -Math.PI * 0.55;
    mesh.leftArm.rotation.x = -0.5;
    mesh.body.rotation.y = 0.28;
  } else if (pose === 'pistol' || pose === 'shoot') {
    mesh.rightArm.rotation.x = -Math.PI * 0.5;
    mesh.gun.visible = true;
  } else if (pose === 'hands_up') {
    mesh.leftArm.rotation.x = -Math.PI * 0.92;
    mesh.rightArm.rotation.x = -Math.PI * 0.92;
  } else if (pose === 'knocked' || pose === 'tumble') {
    mesh.body.rotation.x = Math.PI * 0.48;
    mesh.body.position.y = 0.24;
  }
}

export interface VehicleMesh {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  paintMat: THREE.MeshStandardMaterial;
  wheels: THREE.Mesh[];
  frontWheelPivots: THREE.Group[];
  headlightMat: THREE.MeshStandardMaterial;
  taillightMat: THREE.MeshStandardMaterial;
  sirenRed?: THREE.MeshBasicMaterial;
  sirenBlue?: THREE.MeshBasicMaterial;
}

export function createVehicleMesh(kind: VehicleKind, color: string): VehicleMesh {
  const spec = VEHICLE_SPECS[kind];
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const paintMat = new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.25 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#26384a', roughness: 0.15, metalness: 0.6 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#24272e', roughness: 0.7 });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#fff6d4',
    emissive: new THREE.Color('#fff1b5'),
    emissiveIntensity: 0.15,
  });
  const taillightMat = new THREE.MeshStandardMaterial({
    color: '#a81e24',
    emissive: new THREE.Color('#ff2b34'),
    emissiveIntensity: 0.18,
  });

  // Lower chassis
  const baseH = spec.isVan ? spec.height * 0.78 : spec.isPickup ? 0.65 : 0.62;
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(spec.width, baseH, spec.length), paintMat);
  chassis.position.y = spec.wheelRadius + baseH * 0.5 + 0.05;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  bodyGroup.add(chassis);

  // Cabin / greenhouse
  if (spec.isVan) {
    const roof = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.94, 0.36, spec.length * 0.88), paintMat);
    roof.position.set(0, spec.wheelRadius + baseH + 0.18, -0.1);
    bodyGroup.add(roof);
    const ws = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.86, 0.52, 0.12), glassMat);
    ws.position.set(0, spec.wheelRadius + baseH - 0.18, spec.length * 0.46);
    bodyGroup.add(ws);
  } else if (spec.isPickup) {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.9, 0.72, spec.length * 0.42), paintMat);
    cab.position.set(0, spec.wheelRadius + baseH + 0.34, spec.length * 0.08);
    cab.castShadow = true;
    bodyGroup.add(cab);
    const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.84, 0.46, spec.length * 0.36), glassMat);
    cabGlass.position.set(0, spec.wheelRadius + baseH + 0.34, spec.length * 0.08);
    bodyGroup.add(cabGlass);
  } else {
    const cabLen = spec.isSports ? spec.length * 0.48 : spec.length * 0.56;
    const cabH = spec.isSports ? 0.52 : 0.62;
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.86, cabH, cabLen),
      spec.isPolice ? new THREE.MeshStandardMaterial({ color: '#f0f3f7', roughness: 0.4 }) : paintMat,
    );
    cab.position.set(0, spec.wheelRadius + baseH + cabH * 0.45, -spec.length * 0.06);
    cab.castShadow = true;
    bodyGroup.add(cab);
    const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.89, cabH * 0.68, cabLen * 0.82), glassMat);
    cabGlass.position.set(0, spec.wheelRadius + baseH + cabH * 0.43, -spec.length * 0.06);
    bodyGroup.add(cabGlass);
  }

  // Police lightbar or Taxi sign
  let sirenRed: THREE.MeshBasicMaterial | undefined;
  let sirenBlue: THREE.MeshBasicMaterial | undefined;
  if (spec.isPolice) {
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.3), trimMat);
    barBase.position.set(0, spec.wheelRadius + baseH + 0.66, -0.1);
    bodyGroup.add(barBase);
    sirenRed = new THREE.MeshBasicMaterial({ color: '#c8262e' });
    sirenBlue = new THREE.MeshBasicMaterial({ color: '#2b7de9' });
    const lRed = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.32), sirenRed);
    lRed.position.set(-0.3, spec.wheelRadius + baseH + 0.72, -0.1);
    bodyGroup.add(lRed);
    const lBlue = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.32), sirenBlue);
    lBlue.position.set(0.3, spec.wheelRadius + baseH + 0.72, -0.1);
    bodyGroup.add(lBlue);
  } else if (spec.isTaxi) {
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.22, 0.28),
      new THREE.MeshBasicMaterial({ color: '#fff3a8' }),
    );
    sign.position.set(0, spec.wheelRadius + baseH + 0.7, -0.1);
    bodyGroup.add(sign);
  }

  // Bumpers
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 1.01, 0.22, 0.18), trimMat);
  bumper.position.set(0, spec.wheelRadius + 0.14, spec.length * 0.5);
  bodyGroup.add(bumper);
  const bumperR = bumper.clone();
  bumperR.position.z = -spec.length * 0.5;
  bodyGroup.add(bumperR);

  // Headlights (+Z front) & taillights (-Z rear)
  for (const sx of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.08), headlightMat);
    hl.position.set(sx * (spec.width * 0.32), spec.wheelRadius + 0.42, spec.length * 0.5 + 0.02);
    bodyGroup.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.08), taillightMat);
    tl.position.set(sx * (spec.width * 0.32), spec.wheelRadius + 0.42, -spec.length * 0.5 - 0.02);
    bodyGroup.add(tl);
  }

  // 4 wheels (front 2 sit in steering pivots)
  const wheels: THREE.Mesh[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const wheelGeo = new THREE.CylinderGeometry(spec.wheelRadius, spec.wheelRadius, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#1f2228', roughness: 0.9 });
  const wheelCoords: Array<[number, number, boolean]> = [
    [-spec.width * 0.48, spec.length * 0.32, true],
    [spec.width * 0.48, spec.length * 0.32, true],
    [-spec.width * 0.48, -spec.length * 0.32, false],
    [spec.width * 0.48, -spec.length * 0.32, false],
  ];
  for (const [wx, wz, isFront] of wheelCoords) {
    const wMesh = new THREE.Mesh(wheelGeo, wheelMat);
    if (isFront) {
      const pivot = new THREE.Group();
      pivot.position.set(wx, spec.wheelRadius, wz);
      pivot.add(wMesh);
      root.add(pivot);
      frontWheelPivots.push(pivot);
    } else {
      wMesh.position.set(wx, spec.wheelRadius, wz);
      root.add(wMesh);
    }
    wheels.push(wMesh);
  }

  // Ground shadow quad
  const sh = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 1.15, spec.length * 1.08),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.32, depthWrite: false }),
  );
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 0.03;
  root.add(sh);

  return { root, bodyGroup, paintMat, wheels, frontWheelPivots, headlightMat, taillightMat, sirenRed, sirenBlue };
}

export function syncVehicleMesh(mesh: VehicleMesh, v: VehicleState, nightFactor: number, timeNow: number): void {
  mesh.root.position.set(v.x, v.y, v.z);
  mesh.root.rotation.y = v.yaw;
  mesh.bodyGroup.rotation.z = v.bodyRoll;
  mesh.bodyGroup.rotation.x = v.bodyPitch;

  if (v.wrecked) {
    mesh.paintMat.color.set('#2b2c30');
    mesh.headlightMat.emissiveIntensity = 0;
    mesh.taillightMat.emissiveIntensity = 0;
  } else {
    mesh.paintMat.color.set(v.color);
    const activeLights = v.driverType !== 'none';
    mesh.headlightMat.emissiveIntensity = activeLights ? 0.25 + nightFactor * 2.2 : nightFactor * 0.1;
    mesh.taillightMat.emissiveIntensity = activeLights ? 0.35 + nightFactor * 1.8 : 0.05;
  }

  for (const w of mesh.wheels) w.rotation.x = v.wheelSpin;
  for (const p of mesh.frontWheelPivots) p.rotation.y = v.steerAngle;

  if (mesh.sirenRed && mesh.sirenBlue) {
    if (v.sirenOn && !v.wrecked) {
      const flash = Math.sin(timeNow * 14 + v.aiSirenPhase) > 0;
      mesh.sirenRed.color.set(flash ? '#ff2430' : '#4a1216');
      mesh.sirenBlue.color.set(flash ? '#12294a' : '#2ea0ff');
    } else {
      mesh.sirenRed.color.set('#7a1c22');
      mesh.sirenBlue.color.set('#1f4b82');
    }
  }
}
