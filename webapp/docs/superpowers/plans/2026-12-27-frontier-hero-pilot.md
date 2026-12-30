# Frontier + Hero Pilot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Frontier car in Blender (smooth shell, split glass/interior, hinged flush doors), author Idle/Walk/Run clips for the player hero rig, export both GLBs, and wire them in game with verified door swing and clip-driven locomotion.

**Architecture:** Blender work happens through the Blender MCP (`tools.blender.*`) on the already-running windowed instance (Frontier scene, unsaved — checkpoint first), plus a second launched instance for `v4_heroes.blend` so the open car scene is never replaced. Game changes are two small wirings: door swing sign by pivot side (`entityMesh.ts`) and hero `AnimationMixer` dispatch (`humanRenderer.ts`). Verification is layered: Blender screenshots → offline python GLB audits (pivot rest rotation, flush prediction, clip/bone names) → browser demo screenshots + FPS/console checks.

**Tech Stack:** Blender 5.3.1 via MCP, python GLB audits (struct/json), TypeScript + Three.js r170, Vite build.

**Spec:** `docs/superpowers/specs/2026-12-27-frontier-hero-pilot-design.md`

## Global Constraints

- Never overwrite the user's unsaved Blender scene: `file save_copy` checkpoint verified on disk before any edit; old GLBs backed up to `assets-blender/backups/` before replacement.
- Door pivots export with **identity rest rotation**, panel extends rearward (-Z glTF), hinge at A-pillar front edge; names `SM_Door_L` / `SM_Door_R` (Frontier: L side = Blender +X, matching its `SM_Wheel_FL`).
- Paint/glass contract: shell + door skins keep material name `body1…`; glass keeps `windows1…` datablocks (game recolors only `/carpaint|car_paint_main|body1|material_116/i`).
- Poly budget: ≤ ~45k tris per vehicle (Frontier today 34.8k); smooth-by-angle only, no Subsurf in export path.
- Hero clips named exactly `Idle`, `Walk`, `Run`; every clip keys all 17 `RIG_*` bones; rest pose and bone names unchanged.
- Clip durations: Walk 0.748 s loop, Run 0.491 s loop, Idle 3.2 s loop (match game `walkPhase` rates 8.4 / 12.8 rad/s).
- Flush acceptance: predicted game auto-shift < 5 mm (offline replica of `entityMesh.ts` measurement) **and** in-game closed-door screenshot flush.
- No commits: `V4/` is not a git repository — checkpoints/backups replace commit steps.

## Review Focus

- **Exported door pivot rest rotation is non-identity** (Blender empty orientation leaks through axis conversion) → doors swing in the wrong plane in game. Pinned by Task 3 python audit asserting pivot quaternion ≈ identity.
- **Flush-fit auto-shift reopens a visible gap** after an exactly-flush Blender fit. Pinned by Task 3 predicted-shift measurement (< 5 mm) and Task 7 in-game screenshot.
- **Car exports reversed/scaled** (Blender -Y front vs glTF +Z front confusion) → car faces backward in game. Pinned by Task 3 audit: front axle at z > 0, length 5.27 m ±5%.
- **Procedural overlay accumulates rotation on clip-unkeyed bones** (rig reset skipped when mixer exists) → limbs wind up over time. Pinned by Task 5 keying all 17 bones in every clip + Task 6 ordering (`mixer.update()` before overlays).
- **Unsaved scene loss** (opening `v4_heroes.blend` in the Frontier instance would clobber work). Pinned by Task 1 checkpoint + Task 5 second-instance launch.

---

### Task 1: Checkpoint + Frontier scene audit

**Files:**
- Create: `assets-blender/frontier_pilot_backup.blend` (via MCP `file save_copy`)
- Inspect: live Blender scene (instance 16488)

**Interfaces:**
- Consumes: running Blender instance 16488 with unsaved Frontier scene.
- Produces: verified backup file; material/island inventory of `SM_Body` used by Task 2.

- [ ] **Step 1: Checkpoint.** MCP `file` action `save_copy` to `H:\GTA GLB FILES\V4\assets-blender\frontier_pilot_backup.blend`; confirm via shell `Test-Path` + size > 0.
- [ ] **Step 2: Audit.** MCP `scene` + `inspect` on `SM_Body`: list materials with face counts per material index, loose-parts count, existing modifiers/shape keys. Expected: materials `body1*`, `windows1*`, `seat_interior_body*`, `door_dashboard_console*`, `engine_undercarrage`; record which material owns windshield/side glass/dash/seats faces.
- [ ] **Step 3: Baseline visual.** MCP `look`/`stage` screenshot of the car 3/4 front + side. Expected: faceted shell, no door seams visible, glass fused.
- [ ] **Step 4: Verify checkpoint** (shell): backup exists, size ≥ 100KB. Fail = stop, do not edit live scene.

### Task 2: Frontier surgery — split shell/glass/interior, build hinged doors, smooth

**Files:**
- Modify: live Blender scene `SM_Body` + wheels (instance 16488)
- Produces (in-scene): `SM_Body` (shell), `SM_GlassFront`, `SM_Interior`, `SM_Door_L` pivot (+children), `SM_Door_R` pivot (+children)

**Interfaces:**
- Consumes: Task 1 material inventory.
- Produces: named objects for Task 3 export; pivots `SM_Door_L` at Blender +X side, `SM_Door_R` at −X, identity rest rotation, hinge line at door front edge (A-pillar), panel extending rearward (+Y in Blender).

- [ ] **Step 1: Separate by material.** Via MCP `exec` (bpy): duplicate-then-separate faces by material index into working objects: glass faces (`windows1*`) → `SM_GlassAll`, interior faces (`seat_interior_body*`, `door_dashboard_console*`) → `SM_Interior`, rest stays shell. Keep original `SM_Body` as shell only (delete separated faces from it). Expected: 3 objects, interiors visible when glass hidden.
- [ ] **Step 2: Split front glass.** From `SM_GlassAll`: faces with normal facing forward/up-forward and centroid ahead of A-pillar → `SM_GlassFront`; rear glass stays body-fixed (`SM_GlassRear`); side glass panes → held aside for door assembly (Step 4). Verify by `look` isolation screenshot.
- [ ] **Step 3: Cut door apertures.** On shell: select faces in door rect per side (x beyond ±0.78·halfWidth region, y between front-wheel-arch rear edge and B-pillar, z below beltline) — determine exact bounds from geometry bounding boxes printed via `exec`, iterate visually. Separate cut faces to `SM_DoorPanel_L/R` WIP objects; shrink cut rect by ~4 cm rim all around so shell keeps a frame lip. Expected: visible apertures with rim; interior tub visible through them.
- [ ] **Step 4: Build door assemblies.** For each side: create empty `SM_Door_L`/`SM_Door_R` at hinge line (front edge of cut, x = side surface, vertical axis, zero rotation); parent door panel faces (moved under empty via `exec` matrix parenting keeping world transform), side glass pane, and a simple door card (box slab from interior material, attached inside panel). Expected: rotating empty ±65° in Blender swings panel outward without clipping fender (visual check both sides).
- [ ] **Step 5: Smooth finishing.** Shell + doors: shade smooth by angle (35°) / weighted normals; interior stays flat/low-poly. No Subsurf. Expected: smooth fenders/hood in `look` screenshot, hard creases preserved at panel gaps.
- [ ] **Step 6: Visual gate.** Screenshots: closed flush 3/4 both sides; each door open 65° showing interior (dash/seats/wheel/card). Fail = adjust cut/pivot before proceeding. Record total tris (target ≤ 45k).

### Task 3: Export Frontier + offline GLB audit + flush pre-compensation

**Files:**
- Create: `%TEMP%\frontier_test.glb` (audit target), then replace `public/models/frontier_v4.glb`
- Backup: `assets-blender/backups/frontier_v4_original.glb`

**Interfaces:**
- Consumes: Task 2 scene objects.
- Produces: final `frontier_v4.glb` satisfying the door/pivot/material contract for Task 4/7.

- [ ] **Step 1: Test export.** MCP `file` export GLB (apply modifiers, Y-up glTF transform default) to temp path. Doors closed, rest rotations identity.
- [ ] **Step 2: Python audit** (script in temp dir, struct/json only): assert (a) nodes `SM_Door_L/R` exist with quaternion ≈ identity and translation at ±x≈0.9–1.05, z≈0.6–0.9 (glTF space, front +Z); (b) front axle z > 0 and total length 5.27 m ±5%; (c) paint material name matches `/body1/`; (d) tris ≤ 45k.
- [ ] **Step 3: Flush prediction.** Replicate `entityMesh.ts` measurement in python: door outer |x| vs max non-door |x| in door rect → predicted shift. If |shift| ≥ 5 mm, move Blender pivots by −shift, re-export, re-audit (max 2 iterations). Expected final predicted shift < 5 mm.
- [ ] **Step 4: Ship it.** Backup current `public/models/frontier_v4.glb` to `assets-blender/backups/`, copy audited GLB into place. Verify file size sane (2–6 MB).

### Task 4: Game — door swing sign by pivot side

**Files:**
- Modify: `src/renderer/entityMesh.ts` (`createVehicleFromGlb`, `VehicleMesh`, `syncVehicleMesh`)
- Test: `bench-door.ts` (temp, deleted after; run via esbuild+node like previous benches)

**Interfaces:**
- Consumes: door pivots from any vehicle GLB (identity rest rotation, panel rearward −Z).
- Produces: `VehicleMesh.doorSignL: number`, `doorSignR: number` ∈ {+1, −1}; `syncVehicleMesh` applies `rest.y + sign * eased * maxAng`.

- [ ] **Step 1: Failing bench test.** Node script: build two stub pivots at x=∓0.93 with panel child extending −Z, call the sign logic via a full `createVehicleFromGlb`-equivalent path is too heavy — instead test the exported helper once implemented (Step 3). Expected FAIL: helper/sign undefined.
- [ ] **Step 2: Implement.** In `createVehicleFromGlb`, after pivots found (post flush-fit block): `doorSignL = pivotL.position.x >= 0 ? -1 : 1` (same for R; default +1 when pivot missing). In `syncVehicleMesh`: multiply swing by respective sign.
- [ ] **Step 3: Verify.** Bench asserts: pivot at x=−0.93 → rotation.y positive swing moves panel rear edge toward −X (outward); x=+0.93 → negative angle, rear edge toward +X. Run bench → PASS. `npm run build` clean.

### Task 5: Hero clips in Blender (second instance)

**Files:**
- Create: `assets-blender/heroes_pilot_backup.blend` (`save_copy` of `v4_heroes.blend` scene copy)
- Inspect/Modify: second Blender instance opened on `v4_heroes.blend`
- Test: python GLB audit script (temp)

**Interfaces:**
- Consumes: `v4_heroes.blend` player rig (17 `RIG_*` bones, skinned meshes).
- Produces: `player_male_v4.glb` with animation clips `Idle` (3.2 s), `Walk` (0.748 s), `Run` (0.491 s), each keying all 17 bones; consumed by Task 6 mixer wiring.

- [ ] **Step 1: Launch instance 2** via MCP `session launch` with `v4_heroes.blend` (never open it in instance 16488). Audit: armature bones, existing actions, rest pose screenshot. Save-copy backup of the opened file first.
- [ ] **Step 2: Author clips programmatically.** Via MCP `exec`: for each clip, create action, keyframe all 17 pose bones per cycle from gait curves — legs: thigh swing ±28° (Walk) / ±42° (Run), knee bend phased; arms: counter-swing ±22°/±38° with slight elbow bend, hanging from T-pose bind (upper-arm Z-rotation ≈ −80° baked into clip keys); hips/chest: bob + sway + forward lean (Run); feet: dorsiflexion at swing-through. Set extrapolation cyclic, interpolation linear/bezier smoothed. Blender-side check: scrub frames 0/25/50/75% of Walk, `look` screenshots — arms down, legs stride, no foot-through-floor gross errors.
- [ ] **Step 3: Export test GLB** to temp (animations exported, NLA/skeys per glTF exporter defaults yielding named clips). Python audit: clips present with exact names/durations ±10%, channels cover all 17 `RIG_*` bones in each clip, bone names unchanged, tris ≈ original 53k.
- [ ] **Step 4: Ship it.** Backup current `public/models/player_male_v4.glb` to `assets-blender/backups/`, copy audited GLB into place.

### Task 6: Game — hero mixer wiring with pose precedence

**Files:**
- Modify: `src/renderer/humanRenderer.ts` (hero path in `createHumanMesh` + `poseHumanMesh` skinned branch)

**Interfaces:**
- Consumes: Task 5 clips (`Idle`/`Walk`/`Run`), existing `HumanMesh.mixer` field.
- Produces: hero locomotion driven by clips when present; combat overlays unchanged; procedural path unchanged when clips absent (female hero).

- [ ] **Step 1: Mixer creation.** In V4 hero path: if `hPack.clips` contains Walk+Idle, create `AnimationMixer(cloned)`, store clip actions on mesh (`walkAction`/`runAction`/`idleAction` fields or reuse `mixer` + lookup by name at pose time — prefer explicit fields). Return mesh with `mixer` set.
- [ ] **Step 2: Pose dispatch.** In skinned branch: locomotion poses (idle/walk/run/flee-as-run) → play matching clip (crossfade 0.15 s), **skip** procedural stride/arm-drop/`bodyRoot` bob-sway; all other poses → idle-or-walk base clip playing + existing procedural overlays after `mixer.update(dt)`. `mixer.update(wallDt)` every call. Keep `resetRig` only when no mixer (existing guard).
- [ ] **Step 3: Verify.** `npm run build` clean; browser demo burst screenshots: hero legs stride from clip, arms hang (no T-pose), walking→running transition if bot sprints is smooth; console clean.

### Task 7: Final verification

**Files:**
- Test: browser demo session + FPS sampler (evaluate script used previously)

- [ ] **Step 1:** Reload `?fresh=1&demo=1`; screenshots: (a) hero walking close (clip limbs), (b) Frontier parked on Sunset Blvd — doors closed flush, paint/glass correct.
- [ ] **Step 2:** Console: zero errors. FPS sample 5 s: p50 ≤ 20 ms expected (no regression vs 16.7 ms baseline).
- [ ] **Step 3:** If door flush visibly off in game (>~1 cm gap/proud), return to Task 3 Step 3 with in-game measurement and re-export. Else done: report rollout order (Corvette → GT500 → Hemi → V3 fleet → female/NPC clips).
