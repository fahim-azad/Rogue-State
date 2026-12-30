/**
 * Map expansion renderer — Northgate Airport, Palmera Hill Track, Union Rail Yards
 * and the Palm Beach strip (boardwalk, pier, medical center, parking, bus interchange).
 *
 * Two layers:
 *  1. GLB landmarks (built in Blender, see Blend Files/Expansion) loaded async and
 *     instance-placed per data/expansion.ts.
 *  2. Procedural ground furniture: runway + markings + lights, taxiway, apron,
 *     parking stripes, hill-track ribbon + guardrails + summit viewpoint, rail
 *     corridor (ballast/rails/sleepers/platforms/canopies), boardwalk, umbrellas,
 *     lifeguard towers, ambulances & shelters.
 *
 * All ground ribbons sample getTerrainMeshHeight() so they sit flush on the
 * carved/graded terrain from world/noise.ts.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BRAND } from '../game/brand';
import { AIRPORT, BEACH, HILL_TRACK, RAIL } from '../game/data/expansion';
import { createRng } from '../game/math';
import { getTerrainMeshHeight } from '../game/world/noise';
import type { Vec2 } from '../game/types';

export interface DistrictBundle {
  group: THREE.Group;
  cleanup: () => void;
}

// ---------------------------------------------------------------------------
// GLB landmark templates (async, incremental — mirrors cityMesh's arch loader)
// ---------------------------------------------------------------------------
const DISTRICT_GLBS = [
  'bldg_airport_terminal',
  'prop_control_tower',
  'bldg_hangar',
  'bldg_railway_station',
  'bldg_parking_garage',
  'bldg_hospital',
  'prop_boardwalk_pier',
  'prop_train',
  'bldg_bus_station',
] as const;

interface GlbPlacement {
  glb: (typeof DISTRICT_GLBS)[number];
  x: number;
  z: number;
  y: number;
  yaw: number;
}

const PLACEMENTS: GlbPlacement[] = [
  // Northgate International Airport
  { glb: 'bldg_airport_terminal', x: AIRPORT.terminal.x, z: AIRPORT.terminal.z, y: 0, yaw: AIRPORT.terminal.yaw },
  { glb: 'prop_control_tower', x: AIRPORT.tower.x, z: AIRPORT.tower.z, y: 0, yaw: AIRPORT.tower.yaw },
  { glb: 'bldg_hangar', x: AIRPORT.hangars[0].x, z: AIRPORT.hangars[0].z, y: 0, yaw: AIRPORT.hangars[0].yaw },
  { glb: 'bldg_hangar', x: AIRPORT.hangars[1].x, z: AIRPORT.hangars[1].z, y: 0, yaw: AIRPORT.hangars[1].yaw },
  { glb: 'bldg_parking_garage', x: AIRPORT.parkingGarage.x, z: AIRPORT.parkingGarage.z, y: 0, yaw: AIRPORT.parkingGarage.yaw },
  // Union Rail Yards
  { glb: 'bldg_railway_station', x: RAIL.station.x, z: RAIL.station.z, y: RAIL.stationPad.height, yaw: RAIL.station.yaw },
  { glb: 'bldg_parking_garage', x: RAIL.parkingGarage.x, z: RAIL.parkingGarage.z, y: RAIL.stationPad.height, yaw: RAIL.parkingGarage.yaw },
  { glb: 'prop_train', x: RAIL.train.x, z: RAIL.train.z, y: RAIL.train.y, yaw: 0 },
  // Palm Beach strip
  { glb: 'prop_boardwalk_pier', x: BEACH.pier.x, z: BEACH.pier.z, y: 0, yaw: BEACH.pier.yaw },
  { glb: 'bldg_hospital', x: BEACH.hospital.x, z: BEACH.hospital.z, y: BEACH.hospitalPad.height, yaw: BEACH.hospital.yaw },
  { glb: 'bldg_bus_station', x: BEACH.interchange.busStation.x, z: BEACH.interchange.busStation.z, y: BEACH.interchange.pad.height, yaw: BEACH.interchange.busStation.yaw },
];

// ---------------------------------------------------------------------------
// Small builders
// ---------------------------------------------------------------------------
interface Xform {
  x: number;
  y: number;
  z: number;
  yaw?: number;
  sx?: number;
  sy?: number;
  sz?: number;
}

function makeInstanced(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  transforms: Xform[],
): THREE.InstancedMesh {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, transforms.length));
  im.count = transforms.length;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  transforms.forEach((t, i) => {
    p.set(t.x, t.y, t.z);
    e.set(0, t.yaw ?? 0, 0);
    q.setFromEuler(e);
    s.set(t.sx ?? 1, t.sy ?? 1, t.sz ?? 1);
    m.compose(p, q, s);
    im.setMatrixAt(i, m);
  });
  im.instanceMatrix.needsUpdate = true;
  return im;
}

function resamplePolyline(points: Vec2[], step: number): Vec2[] {
  const out: Vec2[] = [{ ...points[0] }];
  let carry = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const ax = points[i].x;
    const az = points[i].z;
    const bx = points[i + 1].x;
    const bz = points[i + 1].z;
    const segLen = Math.hypot(bx - ax, bz - az);
    if (segLen < 1e-6) continue;
    let d = step - carry;
    while (d <= segLen) {
      const t = d / segLen;
      out.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t });
      d += step;
    }
    carry = (carry + segLen) % step;
  }
  const last = points[points.length - 1];
  const prev = out[out.length - 1];
  if (Math.hypot(last.x - prev.x, last.z - prev.z) > step * 0.4) out.push({ ...last });
  return out;
}

/** Flat ribbon lying on yFn(x,z), `width` metres wide, following a resampled polyline. */
function ribbonGeometry(samples: Vec2[], width: number, yFn: (x: number, z: number) => number): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const n = samples.length;
  for (let i = 0; i < n; i++) {
    const prev = samples[Math.max(0, i - 1)];
    const next = samples[Math.min(n - 1, i + 1)];
    let tx = next.x - prev.x;
    let tz = next.z - prev.z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const nx = -tz;
    const nz = tx;
    const p = samples[i];
    const lx = p.x + (nx * width) / 2;
    const lz = p.z + (nz * width) / 2;
    const rx = p.x - (nx * width) / 2;
    const rz = p.z - (nz * width) / 2;
    pos.push(lx, yFn(lx, lz), lz, rx, yFn(rx, rz), rz);
  }
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Vertical wall strip (guardrail/railing) along a polyline edge at a lateral offset. */
function wallGeometry(samples: Vec2[], offset: number, yBase: number, height: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const n = samples.length;
  for (let i = 0; i < n; i++) {
    const prev = samples[Math.max(0, i - 1)];
    const next = samples[Math.min(n - 1, i + 1)];
    let tx = next.x - prev.x;
    let tz = next.z - prev.z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const nx = -tz;
    const nz = tx;
    const p = samples[i];
    const ex = p.x + nx * offset;
    const ez = p.z + nz * offset;
    pos.push(ex, yBase, ez, ex, yBase + height, ez);
  }
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------
// Main builder
// ---------------------------------------------------------------------------
export function buildDistrictMeshes(): DistrictBundle {
  const C = BRAND.colors;
  const group = new THREE.Group();
  group.name = 'DistrictExpansion';
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const track = <T extends THREE.BufferGeometry | THREE.Material>(o: T): T => {
    if (o instanceof THREE.BufferGeometry) geos.push(o);
    else mats.push(o);
    return o;
  };

  const mat = (color: string, roughness = 0.92, metalness = 0): THREE.MeshStandardMaterial =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness }));

  const asphaltMat = mat(C.asphalt, 0.96);
  const runwayMat = mat(C.asphaltDark, 0.96);
  const concreteMat = mat(C.sidewalk, 0.9);
  const sidewalkMat = mat(C.sidewalk, 0.9);
  const whiteMat = mat(C.crosswalk, 0.7);
  const yellowMat = mat(C.laneYellow, 0.7);
  const woodMat = mat('#9c7a5b', 0.85);
  const woodDarkMat = mat('#5a4636', 0.85);
  const ballastMat = mat('#6e6a63', 0.98);
  const steelMat = mat('#8b9096', 0.4, 0.6);
  const darkMetalMat = mat('#3a3f47', 0.6, 0.3);
  const whiteMat2 = mat('#f2f0ea', 0.8);
  const redMat = mat('#c8262e', 0.7);
  const glowMat = track(
    new THREE.MeshStandardMaterial({ color: '#ffe9b8', emissive: '#ffd98a', emissiveIntensity: 0.9, roughness: 0.5 }),
  );

  const addRect = (minX: number, maxX: number, minZ: number, maxZ: number, y: number, m: THREE.Material, shadow = true): void => {
    const w = maxX - minX;
    const d = maxZ - minZ;
    const g = track(new THREE.PlaneGeometry(w, d));
    g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set((minX + maxX) / 2, y, (minZ + maxZ) / 2);
    mesh.receiveShadow = shadow;
    group.add(mesh);
  };

  const terrainY = (lift: number) => (x: number, z: number) => getTerrainMeshHeight(x, z) + lift;

  // -------------------------------------------------------------------------
  // NORTHGATE INTERNATIONAL AIRPORT
  // -------------------------------------------------------------------------
  const rw = AIRPORT.runway;
  const rwMinX = rw.cx - rw.length / 2;
  const rwMaxX = rw.cx + rw.length / 2;
  const rwMinZ = rw.cz - rw.width / 2;
  const rwMaxZ = rw.cz + rw.width / 2;
  addRect(rwMinX, rwMaxX, rwMinZ, rwMaxZ, 0.06, runwayMat);

  // Centerline dashes + threshold bars + edge lights
  {
    const dashes: Xform[] = [];
    for (let x = rwMinX + 24; x <= rwMaxX - 24; x += 18) {
      dashes.push({ x, y: 0.1, z: rw.cz });
    }
    const dashGeo = track(new THREE.BoxGeometry(8, 0.02, 0.7));
    const dashMesh = makeInstanced(dashGeo, whiteMat, dashes);
    dashMesh.receiveShadow = true;
    group.add(dashMesh);

    const bars: Xform[] = [];
    for (const endX of [rwMinX + 10, rwMaxX - 10]) {
      for (let i = 0; i < 6; i++) {
        bars.push({ x: endX, y: 0.1, z: rw.cz + (i - 2.5) * 5.6 });
      }
    }
    const barGeo = track(new THREE.BoxGeometry(7, 0.02, 1.6));
    group.add(makeInstanced(barGeo, whiteMat, bars));

    const lights: Xform[] = [];
    for (let x = rwMinX + 10; x <= rwMaxX - 10; x += 40) {
      lights.push({ x, y: 0.22, z: rwMinZ + 1.2 });
      lights.push({ x, y: 0.22, z: rwMaxZ - 1.2 });
    }
    const lightGeo = track(new THREE.BoxGeometry(0.34, 0.3, 0.34));
    const lightMesh = makeInstanced(lightGeo, glowMat, lights);
    lightMesh.frustumCulled = false;
    group.add(lightMesh);
  }

  // Taxiway + apron + stands
  const tw = AIRPORT.taxiway;
  addRect(tw.x - tw.width / 2, tw.x + tw.width / 2, tw.minZ, tw.maxZ, 0.055, asphaltMat);
  {
    const dashes: Xform[] = [];
    for (let z = tw.minZ + 6; z <= tw.maxZ - 6; z += 12) {
      dashes.push({ x: tw.x, y: 0.09, z });
    }
    const geo = track(new THREE.BoxGeometry(0.6, 0.02, 6));
    group.add(makeInstanced(geo, yellowMat, dashes));
  }
  const ap = AIRPORT.apron;
  addRect(ap.minX, ap.maxX, ap.minZ, ap.maxZ, 0.05, concreteMat);
  {
    const stands: Xform[] = [];
    for (const sx of [-110, -30, 50]) {
      stands.push({ x: sx, y: 0.08, z: (ap.minZ + ap.maxZ) / 2 });
    }
    const geo = track(new THREE.BoxGeometry(1.0, 0.02, ap.maxZ - ap.minZ - 6));
    group.add(makeInstanced(geo, yellowMat, stands));
  }

  // Airport parking lot + stripes
  const pk = AIRPORT.parkingLot;
  addRect(pk.minX, pk.maxX, pk.minZ, pk.maxZ, 0.05, asphaltMat);
  {
    const stripes: Xform[] = [];
    for (let x = pk.minX + 5; x <= pk.maxX - 5; x += 3) {
      stripes.push({ x, y: 0.08, z: pk.minZ + 4 });
      stripes.push({ x, y: 0.08, z: pk.maxZ - 4 });
    }
    const geo = track(new THREE.BoxGeometry(0.18, 0.02, 6.4));
    group.add(makeInstanced(geo, whiteMat, stripes));
  }

  // Airport access road ribbon
  {
    const samples = resamplePolyline(AIRPORT.accessRoad.points, 5);
    const g = track(ribbonGeometry(samples, AIRPORT.accessRoad.width, terrainY(0.07)));
    const m = new THREE.Mesh(g, asphaltMat);
    m.receiveShadow = true;
    group.add(m);
  }

  // Windsock
  {
    const ws = AIRPORT.windsock;
    const poleG = track(new THREE.CylinderGeometry(0.09, 0.12, 6, 6));
    const pole = new THREE.Mesh(poleG, darkMetalMat);
    pole.position.set(ws.x, 3, ws.z);
    pole.castShadow = true;
    group.add(pole);
    const sockG = track(new THREE.ConeGeometry(0.55, 2.6, 8));
    sockG.rotateZ(Math.PI / 2);
    const sock = new THREE.Mesh(sockG, mat('#e8632a', 0.8));
    sock.position.set(ws.x + 1.3, 5.6, ws.z);
    group.add(sock);
  }

  // -------------------------------------------------------------------------
  // PALMERA HILL TRACK — ribbon, centerline, guardrails, summit viewpoint
  // -------------------------------------------------------------------------
  {
    const samples = resamplePolyline(HILL_TRACK.points, 5);
    const g = track(ribbonGeometry(samples, HILL_TRACK.width, terrainY(0.08)));
    const road = new THREE.Mesh(g, asphaltMat);
    road.receiveShadow = true;
    group.add(road);

    // Dashed centerline oriented along the track tangent
    {
      const dashes: Xform[] = [];
      for (let i = 2; i < samples.length - 2; i += 2) {
        const a = samples[i - 1];
        const b = samples[i + 1];
        const yaw = Math.atan2(b.x - a.x, b.z - a.z);
        dashes.push({ x: samples[i].x, y: getTerrainMeshHeight(samples[i].x, samples[i].z) + 0.12, z: samples[i].z, yaw });
      }
      const geo = track(new THREE.BoxGeometry(0.45, 0.02, 3.2));
      group.add(makeInstanced(geo, whiteMat, dashes));
    }

    // Guardrail posts + rails on both edges (outer side of the climb)
    {
      const posts: Xform[] = [];
      const n = samples.length;
      for (let i = 0; i < n; i += 2) {
        const prev = samples[Math.max(0, i - 1)];
        const next = samples[Math.min(n - 1, i + 1)];
        let tx = next.x - prev.x;
        let tz = next.z - prev.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl;
        tz /= tl;
        const nx = -tz;
        const nz = tx;
        const p = samples[i];
        for (const side of [1, -1]) {
          const ex = p.x + nx * side * (HILL_TRACK.width / 2 + 0.45);
          const ez = p.z + nz * side * (HILL_TRACK.width / 2 + 0.45);
          posts.push({ x: ex, y: getTerrainMeshHeight(ex, ez) + 0.5, z: ez });
        }
      }
      const postGeo = track(new THREE.BoxGeometry(0.14, 1.0, 0.14));
      const postMesh = makeInstanced(postGeo, darkMetalMat, posts);
      postMesh.castShadow = true;
      group.add(postMesh);

      for (const side of [1, -1]) {
        const wg = track(wallGeometry(samples, side * (HILL_TRACK.width / 2 + 0.45), 0, 1));
        // wallGeometry uses absolute Y; shift per-vertex is not available, so build via ribbon at fixed height above terrain:
        wg.dispose();
        // Instead: a thin flat rail ribbon floating at +0.85m reads well at game distance
        const railSamples = samples.map((p, i) => {
          const prev = samples[Math.max(0, i - 1)];
          const next = samples[Math.min(samples.length - 1, i + 1)];
          let tx = next.x - prev.x;
          let tz = next.z - prev.z;
          const tl = Math.hypot(tx, tz) || 1;
          tx /= tl;
          tz /= tl;
          return { x: p.x - tz * side * (HILL_TRACK.width / 2 + 0.45), z: p.z + tx * side * (HILL_TRACK.width / 2 + 0.45) };
        });
        const rg = track(
          ribbonGeometry(
            railSamples,
            0.22,
            (x, z) => getTerrainMeshHeight(x, z) + 0.88,
          ),
        );
        const rail = new THREE.Mesh(rg, steelMat);
        rail.material = steelMat;
        group.add(rail);
      }
    }

    // Summit viewpoint: concrete disk, railing ring, sign board, benches
    {
      const vp = HILL_TRACK.viewpoint;
      const vy = HILL_TRACK.topHeight;
      const diskG = track(new THREE.CylinderGeometry(vp.radius, vp.radius + 0.6, 0.3, 24));
      const disk = new THREE.Mesh(diskG, concreteMat);
      disk.position.set(vp.x, vy + 0.12, vp.z);
      disk.receiveShadow = true;
      group.add(disk);

      const posts: Xform[] = [];
      const ringR = vp.radius - 0.5;
      for (let a = 0; a < Math.PI * 2 - 0.01; a += 0.42) {
        posts.push({ x: vp.x + Math.cos(a) * ringR, y: vy + 0.75, z: vp.z + Math.sin(a) * ringR });
      }
      const postGeo = track(new THREE.BoxGeometry(0.12, 1.1, 0.12));
      group.add(makeInstanced(postGeo, darkMetalMat, posts));
      const ringG = track(new THREE.TorusGeometry(ringR, 0.06, 6, 28));
      ringG.rotateX(Math.PI / 2);
      const ring = new THREE.Mesh(ringG, steelMat);
      ring.position.set(vp.x, vy + 1.28, vp.z);
      group.add(ring);

      // Sign board facing the incoming track
      const signPost = new THREE.Mesh(track(new THREE.BoxGeometry(0.22, 2.4, 0.22)), woodDarkMat);
      signPost.position.set(vp.x - 6, vy + 1.5, vp.z + 4);
      group.add(signPost);
      const board = new THREE.Mesh(track(new THREE.BoxGeometry(3.4, 1.2, 0.14)), woodDarkMat);
      board.position.set(vp.x - 6, vy + 2.6, vp.z + 4);
      board.rotation.y = 0.7;
      board.castShadow = true;
      group.add(board);

      // Two benches
      for (const [bx, bz, byaw] of [
        [vp.x + 4, vp.z - 3, -0.9],
        [vp.x - 2, vp.z - 6, -0.4],
      ] as const) {
        const bench = new THREE.Mesh(track(new THREE.BoxGeometry(2.4, 0.5, 0.7)), woodMat);
        bench.position.set(bx, vy + 0.55, bz);
        bench.rotation.y = byaw;
        bench.castShadow = true;
        group.add(bench);
      }
    }
  }

  // -------------------------------------------------------------------------
  // UNION RAIL YARDS — ballast, rails, sleepers, platforms, canopies, buffers
  // -------------------------------------------------------------------------
  {
    const padY = RAIL.stationPad.height;
    const tMinZ = RAIL.trackMinZ;
    const tMaxZ = RAIL.trackMaxZ;
    const tMidZ = (tMinZ + tMaxZ) / 2;
    const tLen = tMaxZ - tMinZ;

    addRect(546, 584, tMinZ - 6, tMaxZ + 2, padY + 0.08, ballastMat);

    // Rails (4 long boxes) + sleepers
    {
      const railGeo = track(new THREE.BoxGeometry(0.14, 0.18, tLen));
      for (const tx of RAIL.tracksX) {
        for (const off of [-0.72, 0.72]) {
          const rail = new THREE.Mesh(railGeo, steelMat);
          rail.position.set(tx + off, RAIL.railY, tMidZ);
          group.add(rail);
        }
      }
      const sleepers: Xform[] = [];
      for (let z = tMinZ + 2; z <= tMaxZ - 2; z += 2.2) {
        for (const tx of RAIL.tracksX) {
          sleepers.push({ x: tx, y: padY + 0.16, z });
        }
      }
      const slGeo = track(new THREE.BoxGeometry(2.6, 0.14, 0.3));
      group.add(makeInstanced(slGeo, woodDarkMat, sleepers));
    }

    // Platforms + canopies
    for (const plat of [RAIL.platformW, RAIL.platformE]) {
      const w = plat.maxX - plat.minX;
      const d = plat.maxZ - plat.minZ;
      const slab = new THREE.Mesh(track(new THREE.BoxGeometry(w, 0.24, d)), sidewalkMat);
      slab.position.set((plat.minX + plat.maxX) / 2, plat.y - 0.12, (plat.minZ + plat.maxZ) / 2);
      slab.receiveShadow = true;
      slab.castShadow = true;
      group.add(slab);

      const cx = (plat.minX + plat.maxX) / 2;
      const roof = new THREE.Mesh(track(new THREE.BoxGeometry(w + 1.6, 0.18, d - 16)), mat(C.buildingCream, 0.8));
      roof.position.set(cx, 4.7, (plat.minZ + plat.maxZ) / 2);
      roof.castShadow = true;
      group.add(roof);
      const posts: Xform[] = [];
      for (let z = plat.minZ + 10; z <= plat.maxZ - 10; z += 12) {
        posts.push({ x: cx - w / 2 + 1.2, y: 3.1, z });
        posts.push({ x: cx + w / 2 - 1.2, y: 3.1, z });
      }
      const postGeo = track(new THREE.BoxGeometry(0.2, 3.0, 0.2));
      const postMesh = makeInstanced(postGeo, darkMetalMat, posts);
      postMesh.castShadow = true;
      group.add(postMesh);
    }

    // Buffer stops at the north terminus
    for (const tx of RAIL.tracksX) {
      const beam = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 0.5, 0.4)), redMat);
      beam.position.set(tx, padY + 1.0, tMinZ + 1);
      group.add(beam);
      for (const off of [-0.9, 0.9]) {
        const leg = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 1.0, 0.24)), darkMetalMat);
        leg.position.set(tx + off, padY + 0.5, tMinZ + 1.4);
        group.add(leg);
      }
    }

    // Station parking lot + stripes
    const rp = RAIL.parkingLot;
    addRect(rp.minX, rp.maxX, rp.minZ, rp.maxZ, padY + 0.04, asphaltMat);
    {
      const stripes: Xform[] = [];
      for (let x = rp.minX + 4; x <= rp.maxX - 4; x += 3) {
        stripes.push({ x, y: padY + 0.07, z: rp.minZ + 4 });
        stripes.push({ x, y: padY + 0.07, z: rp.maxZ - 4 });
      }
      const geo = track(new THREE.BoxGeometry(0.18, 0.02, 6));
      group.add(makeInstanced(geo, whiteMat, stripes));
    }

    // Access road ribbon
    {
      const samples = resamplePolyline(RAIL.accessRoad.points, 4);
      const g = track(ribbonGeometry(samples, RAIL.accessRoad.width, terrainY(0.07)));
      const m = new THREE.Mesh(g, asphaltMat);
      m.receiveShadow = true;
      group.add(m);
    }
  }

  // -------------------------------------------------------------------------
  // PALM BEACH STRIP — boardwalk, lamps, hospital ER, parking, interchange,
  // lifeguard towers, umbrellas
  // -------------------------------------------------------------------------
  {
    const bw = BEACH.boardwalk;
    const deckY = bw.y;
    addRect(bw.minX, bw.maxX, bw.minZ, bw.maxZ, deckY, woodMat);

    // Ocean-side railing: top rail + posts
    {
      const rail = new THREE.Mesh(track(new THREE.BoxGeometry(bw.maxX - bw.minX, 0.12, 0.12)), woodDarkMat);
      rail.position.set((bw.minX + bw.maxX) / 2, deckY + 1.05, bw.maxZ - 0.3);
      group.add(rail);
      const posts: Xform[] = [];
      for (let x = bw.minX + 2; x <= bw.maxX - 2; x += 4) {
        posts.push({ x, y: deckY + 0.55, z: bw.maxZ - 0.3 });
      }
      const postGeo = track(new THREE.BoxGeometry(0.14, 1.1, 0.14));
      group.add(makeInstanced(postGeo, woodDarkMat, posts));
    }

    // Boardwalk lamps
    {
      const posts: Xform[] = [];
      const heads: Xform[] = [];
      for (let x = bw.minX + 10; x <= bw.maxX - 10; x += 24) {
        posts.push({ x, y: deckY + 1.7, z: bw.minZ + 1.6 });
        heads.push({ x, y: deckY + 3.5, z: bw.minZ + 1.6 });
      }
      const postGeo = track(new THREE.CylinderGeometry(0.09, 0.12, 3.4, 6));
      const postMesh = makeInstanced(postGeo, darkMetalMat, posts);
      postMesh.castShadow = true;
      group.add(postMesh);
      const headGeo = track(new THREE.SphereGeometry(0.24, 8, 6));
      group.add(makeInstanced(headGeo, glowMat, heads));
    }

    // Hospital ER canopy + ambulances + access road
    {
      const hp = BEACH.hospital;
      const padY = BEACH.hospitalPad.height;
      const frontZ = hp.z - 12 - 6; // building front (-Z) + canopy reach
      const canopy = new THREE.Mesh(track(new THREE.BoxGeometry(12, 0.3, 6)), whiteMat2);
      canopy.position.set(hp.x, padY + 3.4, frontZ + 1);
      canopy.castShadow = true;
      group.add(canopy);
      const cp: Xform[] = [];
      for (const ox of [-5, 5]) {
        for (const oz of [-2, 2]) {
          cp.push({ x: hp.x + ox, y: padY + 1.7, z: frontZ + 1 + oz });
        }
      }
      const postGeo = track(new THREE.BoxGeometry(0.22, 3.4, 0.22));
      const postMesh = makeInstanced(postGeo, whiteMat2, cp);
      postMesh.castShadow = true;
      group.add(postMesh);

      for (const ax of [-14, 6]) {
        const body = new THREE.Mesh(track(new THREE.BoxGeometry(4.6, 2.1, 2.0)), whiteMat2);
        body.position.set(hp.x + ax, padY + 1.05, frontZ + 1);
        body.castShadow = true;
        group.add(body);
        const stripe = new THREE.Mesh(track(new THREE.BoxGeometry(4.7, 0.45, 2.05)), redMat);
        stripe.position.set(hp.x + ax, padY + 1.5, frontZ + 1);
        group.add(stripe);
      }

      const samples = resamplePolyline(BEACH.hospitalRoad.points, 3);
      const g = track(ribbonGeometry(samples, BEACH.hospitalRoad.width, terrainY(0.07)));
      const m = new THREE.Mesh(g, asphaltMat);
      m.receiveShadow = true;
      group.add(m);
    }

    // Beach parking lot + stripes
    {
      const pk = BEACH.parkingLot;
      const padY = pk.height;
      addRect(pk.minX, pk.maxX, pk.minZ, pk.maxZ, padY + 0.03, asphaltMat);
      const stripes: Xform[] = [];
      for (let x = pk.minX + 5; x <= pk.maxX - 5; x += 3) {
        stripes.push({ x, y: padY + 0.06, z: pk.minZ + 4 });
        stripes.push({ x, y: padY + 0.06, z: pk.maxZ - 4 });
      }
      const geo = track(new THREE.BoxGeometry(0.18, 0.02, 6));
      group.add(makeInstanced(geo, whiteMat, stripes));
    }

    // Bus interchange: pad, shelters, bays, poles
    {
      const ic = BEACH.interchange;
      const padY = ic.pad.height;
      addRect(ic.pad.minX, ic.pad.maxX, ic.pad.minZ, ic.pad.maxZ, padY + 0.03, asphaltMat);
      const shelterRoofMat = mat('#3d8c9e', 0.8);
      for (const s of ic.shelters) {
        const roof = new THREE.Mesh(track(new THREE.BoxGeometry(12, 0.25, 4)), shelterRoofMat);
        roof.position.set(s.x, padY + 2.95, s.z);
        roof.castShadow = true;
        group.add(roof);
        const posts: Xform[] = [];
        for (const ox of [-5.2, 5.2]) {
          for (const oz of [-1.4, 1.4]) {
            posts.push({ x: s.x + ox, y: padY + 1.5, z: s.z + oz });
          }
        }
        const postGeo = track(new THREE.BoxGeometry(0.16, 2.9, 0.16));
        const pm = makeInstanced(postGeo, darkMetalMat, posts);
        pm.castShadow = true;
        group.add(pm);
      }
      // Bay stripes along the south edge
      const stripes: Xform[] = [];
      for (let x = ic.pad.minX + 8; x <= ic.pad.maxX - 8; x += 5) {
        stripes.push({ x, y: padY + 0.06, z: ic.pad.maxZ - 6 });
      }
      const geo = track(new THREE.BoxGeometry(0.2, 0.02, 9));
      group.add(makeInstanced(geo, yellowMat, stripes));
    }

    // Lifeguard towers
    {
      const cabinColors = ['#e05a7d', '#28b5b5', '#f0b840'];
      BEACH.lifeguardTowers.forEach((t, i) => {
        const baseY = getTerrainMeshHeight(t.x, t.z);
        const legs: Xform[] = [];
        for (const ox of [-1.3, 1.3]) {
          for (const oz of [-1.3, 1.3]) {
            legs.push({ x: t.x + ox, y: baseY + 1.3, z: t.z + oz });
          }
        }
        const legGeo = track(new THREE.BoxGeometry(0.2, 2.6, 0.2));
        const legMesh = makeInstanced(legGeo, woodDarkMat, legs);
        legMesh.castShadow = true;
        group.add(legMesh);
        const cabin = new THREE.Mesh(track(new THREE.BoxGeometry(3.2, 2.2, 3.2)), mat(cabinColors[i % 3], 0.75));
        cabin.position.set(t.x, baseY + 3.7, t.z);
        cabin.castShadow = true;
        group.add(cabin);
        const roofG = track(new THREE.ConeGeometry(2.7, 1.3, 4));
        const roof = new THREE.Mesh(roofG, whiteMat2);
        roof.position.set(t.x, baseY + 5.45, t.z);
        roof.rotation.y = Math.PI / 4;
        roof.castShadow = true;
        group.add(roof);
      });
    }

    // Beach umbrellas scattered over the sand bands
    {
      const rng = createRng(4242);
      const umbrellaColors = ['#e05a7d', '#28b5b5', '#f0b840', '#ff6f52', '#7a63c4'];
      const byColor: Xform[][] = umbrellaColors.map(() => []);
      const poles: Xform[] = [];
      for (const zone of BEACH.umbrellaZones) {
        const spanX = zone.maxX - zone.minX;
        const count = Math.max(1, Math.floor(spanX / 13));
        for (let i = 0; i < count; i++) {
          const x = zone.minX + 4 + rng() * Math.max(1, spanX - 8);
          const z = 370 + rng() * 30;
          const ci = Math.floor(rng() * umbrellaColors.length);
          byColor[ci].push({ x, y: 0, z, yaw: rng() * Math.PI });
          poles.push({ x, y: 0, z });
        }
      }
      const canopyGeo = track(new THREE.ConeGeometry(1.8, 0.6, 8));
      const poleGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 5));
      byColor.forEach((list, ci) => {
        if (list.length === 0) return;
        const groundY = (t: Xform) => getTerrainMeshHeight(t.x, t.z);
        const canopies = makeInstanced(
          canopyGeo,
          mat(umbrellaColors[ci], 0.8),
          list.map((t) => ({ ...t, y: groundY(t) + 2.15 })),
        );
        canopies.castShadow = true;
        group.add(canopies);
      });
      const poleMesh = makeInstanced(
        poleGeo,
        woodDarkMat,
        poles.map((t) => ({ ...t, y: getTerrainMeshHeight(t.x, t.z) + 1.15 })),
      );
      group.add(poleMesh);
    }
  }

  // -------------------------------------------------------------------------
  // GLB landmark instances (async, incremental)
  // -------------------------------------------------------------------------
  const glbGroup = new THREE.Group();
  glbGroup.name = 'DistrictGlbs';
  group.add(glbGroup);

  const cache = new Map<string, THREE.Group>();
  const listeners: Array<() => void> = [];
  let loadStarted = false;
  let loadDone = false;

  const rebuildInstances = (): void => {
    // Clear previous clones (geometries/materials stay shared with the cached templates)
    for (let i = glbGroup.children.length - 1; i >= 0; i--) {
      glbGroup.remove(glbGroup.children[i]);
    }
    for (const p of PLACEMENTS) {
      const tpl = cache.get(p.glb);
      if (!tpl) continue;
      const inst = tpl.clone(true);
      inst.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.frustumCulled = false;
        }
      });
      inst.position.set(p.x, p.y, p.z);
      inst.rotation.y = p.yaw;
      glbGroup.add(inst);
    }
  };

  const notify = (): void => {
    rebuildInstances();
    const cbs = listeners.splice(0, listeners.length);
    for (const cb of cbs) cb();
  };

  if (!loadStarted) {
    loadStarted = true;
    const loader = new GLTFLoader();
    let remaining = DISTRICT_GLBS.length;
    const finishOne = () => {
      remaining--;
      if (remaining === 0) loadDone = true;
      notify();
    };
    for (const name of DISTRICT_GLBS) {
      loader.load(
        `./models/${name}.glb`,
        (gltf) => {
          cache.set(name, gltf.scene);
          finishOne();
        },
        undefined,
        (err) => {
          console.warn(`[district] Failed to load ./models/${name}.glb:`, err);
          finishOne();
        },
      );
    }
  }

  rebuildInstances();

  const cleanup = (): void => {
    if (!loadDone) {
      // In-flight loads will simply find no group; harmless.
    }
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    glbGroup.clear();
    group.clear();
  };

  return { group, cleanup };
}