# Mannequin Walk + Walk Carry Retarget Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]` module syntax for tracking.

**Goal:** Retarget the mannequin Walk (1.33 s) and Walk Carry (2.0 s) clips onto the hero and all six GTA NPC rigs in Blender (baked actions, rest poses preserved), then wire a carrying state (cash bag in hands, no sprint) and NPC clip dispatch in game so normal walking and carrying use the mannequin motion everywhere.

**Architecture:** Delta-transfer retarget in Blender python (via MCP `exec`): sample source pose-bone world matrices per frame, compute armature-space rotation/translation deltas, convert into each target armature's space (facing/up alignment), apply as own-origin deltas (the technique proven in the hero-clip pilot), keyframe all canonical bones. Exports are selection-only GLBs audited offline (rest TRS/joints unchanged, clips present). Game side adds `carrying` flags, hero/NPC loco dispatch including `WalkCarry`, carry props, and a sprint cap while carrying.

**Tech Stack:** Blender 5.3.1 via MCP (instances 16488 Frontier untouched, 1032 heroes), python GLB audits, TypeScript + Three.js r170, Vite.

**Spec:** `docs/superpowers/specs/2026-12-27-mannequin-walk-carry-design.md`

## Global Constraints

- Blender retarget + bake only (no runtime retarget in game code).
- Rest pose / bind matrices byte-identical to current GLBs (audit vs `assets-blender/backups/` originals); only animations added/replaced.
- Hero keeps authored `Idle`/`Run` clips; its `Walk` is replaced by the mannequin bake (same clip name `Walk`).
- Tempo: hero Walk clip `timeScale` set from measured stride (Task 1) to match player walk speed; NPC Walk `timeScale` per ped = clipCycle × speed×2.4/(2π) (their existing `walkPhase` rate).
- Baked clips key every canonical bone (17 hero bones; mapped subset on NPC rigs) — no overlay accumulation.
- Both Blender instances checkpointed before edits (`save_copy`); GLB backups in `assets-blender/backups/` before replacement.
- Carry rules: sprint disabled while carrying (player + fleeing Marco keeps his speed); combat overlays unchanged on carry base clip.

## Review Focus

- **Retarget axis mirroring** (source facing ≠ target facing → backward walk / inverted arm swing). Pinned by per-rig facing assertions + Blender phase screenshots in Tasks 1–2.
- **Rest-pose corruption on GLB import/re-export** (bone rolls or bind matrices drift → game rig breaks silently). Pinned by Task 2 audit comparing rest TRS/joints/tris vs backups.
- **Foot skate from wrong timeScale** (stride length ≠ speed × cycle time). Pinned by Task 1 stride measurement feeding documented timeScale values.
- **Carry clip under combat overlays** breaking aim/block poses or playing during dodge/knocked. Pinned by Task 4 bench dispatch test.
- **Carrier assignment hitting mission-critical peds** (givers/Marco double-carry, cops). Pinned by Task 3 spawn-logic check (civilians only, givers excluded).

---

### Task 1: Hero retarget proof (Walk + WalkCarry baked onto male hero)

**Files:**
- Modify: Blender instance 1032 (`ARM_Player_Male_V4` actions `Walk` replaced, `WalkCarry` added)
- Create temp: `%TEMP%\hero_retarget_test.glb`, audit script output (ledger)
- Checkpoint: `assets-blender/heroes_pilot_v2.blend` already exists; new `save_copy` before edits → `heroes_carry_backup.blend`

**Interfaces:**
- Consumes: mannequin GLBs at `C:\Users\itsho\Pictures\Familty Animation\Male mannequin-Walk.glb` / `-Walk Carry.glb`; pilot own-origin delta method (`rest_inv @ own_delta @ rest`).
- Produces: baked `Walk` + `WalkCarry` actions on hero armature; measured stride lengths + chosen hero timeScales (ledger) consumed by Task 4.

- [ ] **Step 1: Checkpoint + import.** `save_copy` heroes backup. MCP `file import` both mannequin GLBs into instance 1032 (new collections `MANNEQUIN_WALK`, `MANNEQUIN_CARRY`, hidden from render). Audit imported armatures: bone names, facing (toe−hips direction in armature space), fps.
- [ ] **Step 2: Facing/axis alignment (numeric).** In exec: compute each armature's facing/up/side frame from rest bone positions; build correction rotation C mapping source armature axes → target armature axes. Assert: applying C to source facing yields target facing (dot > 0.99).
- [ ] **Step 3: Delta-transfer bake.** For each source clip: sample frames at scene fps (24), evaluated source pose-bone world matrices → per-bone world delta rotation+translation vs source rest; convert via C into target armature space; apply as own-origin deltas to target bones (canonical pairs: pelvis→Hips(+root translation), spine_01→Spine, spine_02→Chest, spine_03→Chest composed, neck_01→Neck, Head, upperarm/lowerarm/hand, thigh/shin/foot equivalents by canonical names). Key every frame, all 17 target bones (unmapped = identity). Actions named `Walk` (replace) / `WalkCarry` (new), LINEAR interpolation.
- [ ] **Step 4: Visual gate.** Screenshots at 0/25/50/75% of Walk and mid WalkCarry: no joint flips, arms hang/swing (Walk) or hold forward (Carry), feet contact near ground. Measure stride: ankle world travel per cycle (both feet) → record in ledger; compute hero walk timeScale = 1.33 / cycleTimeAtStruttedSpeed and carry timeScale likewise (player walk speed from `player.ts`).
- [ ] **Step 5: Export + audit.** Selection-export hero (armature + male meshes) to temp GLB; python audit: clips `Idle/Walk/Run/WalkCarry` present, durations ±10%, 17/17 bones keyed in Walk/WalkCarry, skin joints + rest TRS identical to `assets-blender/backups/player_male_v4_original.glb` (allow float epsilon), tris unchanged.

### Task 2: NPC rigs batch retarget (6 rigs)

**Files:**
- Modify: temp GLBs per NPC in `%TEMP%\npc_retarget\`, then replace `public/models/npc_*.glb` (backups first)
- Checkpoint: none in Blender (scratch imports per rig, removed after each)

**Interfaces:**
- Consumes: Task 1 alignment + delta-transfer method (script parameterized by target armature).
- Produces: shipped NPC GLBs each gaining `Walk` + `WalkCarry` baked actions; consumed by Task 4 NPC dispatch.

- [ ] **Step 1: Per-rig import + bake.** For each of `npc_saturno`, `npc_yago`, `npc_rani`, `npc_ben`, `npc_m011`, `npc_realistic_man`: import GLB into instance 1032 (own collection, offset from hero), determine facing, canonical-map its bones (same token rules as game `mapCanonicalBoneName`), delta-transfer both mannequin clips, bake actions `Walk`/`WalkCarry` keying all mapped bones + hips/spine/head/neck chain; delete scratch import before next rig.
- [ ] **Step 2: Visual spot-checks.** Screenshots: Saturno Walk 25% + Carry mid; Ben Walk 50% (most complex rig: 447 joints, femur/tibia mapping); RealisticMan Carry mid. Fail = fix mapping/axis for that rig, rebake.
- [ ] **Step 3: Export + audit each.** Selection-export rig (armature+meshes) to temp; audit vs current shipped GLB: rest TRS/joints identical, tris identical, new clips present/durations, mapped bones ≥ core set (hips/spine/chest/neck/head/arms/legs per side). Ship each passing GLB (backup originals to `assets-blender/backups/` first).

### Task 3: Carrying state (types + engine + missions + player speed cap)

**Files:**
- Modify: `src/game/types.ts` (`PlayerState.carrying?`, `PedState.carrying?` — PedState already has optional fields pattern), `src/game/engine.ts` (cash-bag pickup/delivery hooks, civilian carrier assignment), `src/game/systems/missions.ts` (set/clear carrying at stage transitions; Marco carrying), `src/game/entities/player.ts` (no sprint while carrying)

**Interfaces:**
- Consumes: existing cash-bag flow (`missions.ts` debt_collector stages 0→1 drop, 1→2 pickup, 2→delivery).
- Produces: `player.carrying: boolean`, `ped.carrying?: boolean` consumed by Tasks 4–5.

- [ ] **Step 1: Failing bench.** Headless engine test (esbuild+node like previous benches): construct engine, simulate debt mission to pickup via direct state calls if reachable, else assert flags exist/default false and Marco/carrier assignment counts from `populateWorld` (civilians i%6 → carrying true, givers/cops false). Expected RED: fields undefined.
- [ ] **Step 2: Implement flags.** Types + engine: on cash-bag pickup set `player.carrying = true`; on delivery stage completion set false (read exact stage transitions first). Marco: `carrying = true` at spawn, cleared when `droppedBag` set. Civilians: in `populateWorld` civilian loop `carrying: i % 6 === 0 || undefined` (beachgoers excluded — separate loop untouched). Player: in `stepPlayerOnFoot`, sprint multiplier suppressed when `player.carrying`.
- [ ] **Step 3: Verify.** Bench GREEN (flags + counts), `npm run build` clean.

### Task 4: Loco dispatch — hero WalkCarry + NPC clip dispatch + tempo

**Files:**
- Modify: `src/renderer/humanRenderer.ts` (hero loco target selection incl. carry; NPC skinned path: build locoActions from template clips when `Walk` present; modular carry arm pose), `src/renderer/GameRenderer.ts` (pass `carrying` into pose params)
- Test: `bench-carry.ts` (temp; stub-mesh dispatch test like bench-loco)

**Interfaces:**
- Consumes: Task 3 flags; Task 1/2 baked clip names `Walk`/`WalkCarry` + ledger timeScales.
- Produces: `HumanAnimParams.carrying?: boolean`; hero loco target: walk+carrying→carry clip (timeScale from Task 1), combat movingBase→carry when carrying; NPC skinned: walk→Walk (ts by speed class), run/flee→Walk ts×~1.6, carrying→WalkCarry, idle→existing clip; procedural-swing fallback only when no Walk clip.

- [ ] **Step 1: Failing bench.** Stub hero mesh with locoActions incl. carry: pose walk+carrying → expect carry action current; pose pistol@8 carrying → expect carry base (not run); NPC stub with Walk clip: walk pose → Walk action current. Expected RED.
- [ ] **Step 2: Implement dispatch.** Hero: add `carry` to locoActions (find `/carry/i`), target logic per Interfaces. NPC creation (PATH B): if template clips contain Walk, build locoActions from clips (idle = existing idle/default clip if any) and store on mesh; skinned pose branch: if `locoActions` present use same dispatch as hero (tempo: action.timeScale set on selection: walk ts = f(speed) per Global Constraints formula, carry ts = Task 1 value scaled by ped speed ratio — set only on clip change). Modular path: in non-skinned walk branch, when `p.carrying`, override arm rotations to held-forward pose after swing (upper Rx −0.85, forearm Rx −1.15, elbows in) — visual check in Task 5.
- [ ] **Step 3: Verify.** Bench GREEN; `npm run build` clean.

### Task 5: Carry props + final verification

**Files:**
- Modify: `src/renderer/GameRenderer.ts` (player carry bag mesh + ped carry props)
- Test: browser demo session

**Interfaces:**
- Consumes: Task 3 flags, Task 4 dispatch.
- Produces: visible bag/box in carriers' hands/front.

- [ ] **Step 1: Props.** Player: clone of cash-bag look (green box+bag geometry already used for world pickup — build small bag group once) attached to `playerMesh.root` at front (0, 0.95, 0.38), visible iff `engine.player.carrying`. Ped carriers: small box mesh child of ped root front, visible iff `p.carrying` (created lazily per carrier ped, removed with ped mesh lifecycle).
- [ ] **Step 2: Browser verify.** Demo burst: hero mannequin gait (stride frames differ from authored pilot), NPC carrier on sidewalk with box + carry gait, Marco carry if reached; console zero warnings; FPS p50 spot-check.
- [ ] **Step 3: Regression.** `npm run build` clean; bench suites (door/loco/carry) re-run green. Report rollout leftovers (female hero, modular smooth/carry polish).
