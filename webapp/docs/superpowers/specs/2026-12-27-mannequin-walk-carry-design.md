# Mannequin Walk + Walk Carry — Blender retarget to hero & NPC rigs, carry state

**Date:** 2026-12-27 · **Status:** awaiting approval · **Approach:** A (Blender retarget + bake per rig)

## Intent and why

The user supplied two mocap-style mannequin clips — `Male mannequin-Walk.glb`
(1.33 s in-place loop, UE-style 65-bone rig) and `Male mannequin-Walk Carry.glb`
(2.0 s, arms holding in front). They should become the normal-walk and
carrying-walk motion for the player hero and NPCs, replacing the
procedurally-authored hero Walk and the procedural NPC stride. The game also
needs a real **carrying state**: today the debt-collector cash bag disappears
instantly on pickup; carrying should show the bag in the character's hands
until delivery, and some NPCs should walk around carrying bags/boxes.

## Goals

1. **Blender retarget + bake (per rig):** for hero (male) and each GTA NPC rig
   (Saturno, Yago, Rani, Ben, M011, RealisticMan): import mannequin + target
   into Blender, copy-rotation retarget with rest-pose axis correction via
   canonical bone mapping (pelvis→Hips, spine_01→Spine, spine_02/03→Chest,
   neck_01→Neck, Head, upperarm/lowerarm/hand, thigh/shin/foot equivalents),
   bake two new actions onto the target armature: `Walk` (from mannequin Walk)
   and `WalkCarry` (from mannequin Walk Carry). Screenshot-verify each rig at
   several cycle phases before export.
2. **Exports:** each target GLB gains the two baked clips; bone names, rest
   pose, meshes, materials unchanged (Ben/Rani/etc. keep their existing clips;
   hero keeps authored Idle/Run). Backups of current GLBs first.
3. **Hero wiring:** hero `Walk` clip is replaced by the mannequin bake
   (same clip name → no dispatch change for walk); authored `Run`/`Idle`
   kept. New `WalkCarry` clip added to loco dispatch.
4. **Carrying state (game):**
   - `PlayerState.carrying?: boolean` — set on cash-bag pickup (debt_collector
     stage 1→2), cleared on delivery (stage 2 complete) — check exact mission
     flow in `missions.ts` before wiring.
   - While carrying: locomotion clips = WalkCarry (walk speed), combat
     overlays unchanged on top; sprint disabled (speed capped at walk);
     bag prop mesh attached in front of chest (renderer, follows player yaw).
   - `PedState.carrying?: boolean` — assigned at spawn to a subset of
     civilians (every ~6th) and to Marco pre-knockdown; carriers walk with
     WalkCarry + a bag/box prop at their front.
5. **NPC wiring:** skinned NPCs with baked clips get hero-style locomotion
   dispatch in `poseHumanMesh`: walk→`Walk`, run/flee→`Walk` time-scaled,
   carrying+walking→`WalkCarry`, idle→existing idle clip if present else
   procedural breathing. Modular (non-skinned) NPCs keep procedural walk;
   carrying adds procedural forward-bent arm pose + prop. Tempo: clip
   `timeScale` matched to each ped's `walkPhase` rate (cycle = 2π/(speed·2.4))
   so stride frequency matches ground speed as before.

## Non-goals

- Female hero retarget (same recipe, rollout after pilot rigs verified).
- Replacing authored hero Run/Idle, or NPC existing Idle/Default clips.
- New carryable item types or mission changes beyond the cash bag.
- Finger animation (mannequin fingers map to no target bones; hands stay as-is).

## Constraints

- Retarget via Blender constraints + bake only (Approach A); game code never
  retargets at runtime.
- **Tempo lock:** hero Walk clip plays at `timeScale = 1.33/0.748 ≈ 1.78`
  (matches existing 8.4 rad/s `walkPhase` so footstep events stay synced);
  NPC Walk `timeScale = speed · 2.4 · 1.33 / (2π)` per ped, updated when
  speed class changes (walk vs flee), not per frame.
- Carry clip tempo: mannequin WalkCarry is 2.0 s; hero carry walk plays at
  `timeScale = 2.0/0.748 ≈ 2.67`?? — NO: builder must measure authored stride
  vs game speed in Blender verification and pick timeScale so feet don't
  skate badly at player walk speed; document the chosen value.
- Baked clips must key every canonical bone the game reads (all mapped rig
  bones) to avoid overlay accumulation (mixer resets keyed bones each frame).
- Rest pose / bind matrices byte-identical to current GLBs (verify in audit:
  skin joints + rest TRS unchanged, only animations added).
- Blender scene safety: work in the heroes instance (1032, checkpointed as
  `heroes_pilot_v2.blend`) plus per-rig scratch scenes; NPC GLBs imported,
  never opened over the Frontier scene (instance 16488 untouched).
- GLB backups to `assets-blender/backups/` before any replacement.

## Approaches considered

- **A. Blender retarget + bake per rig (chosen).** Standard, visually
  verifiable per rig, self-contained GLBs. Cost: per-rig setup (7 rigs).
- **B. Runtime retarget in three.js.** One code path incl. modular rigs, but
  per-bone axis correction in JS is fragile and costs per-ped per-frame CPU.
- **C. Offline python GLB→GLB quaternion transfer.** Batchable, but blind
  (no visual check until in-game) and fiddly across hierarchy differences.

## Verification gates

1. **Per-rig Blender screenshots:** Walk at 0/25/50/75% cycle + WalkCarry
   mid-cycle — arms/legs plausible, no joint flips, feet near ground plane.
2. **GLB audits (python):** clips `Walk`/`WalkCarry` present with expected
   durations (±10%), all canonical bones keyed, rest TRS/joints unchanged vs
   backup, tris unchanged.
3. **Tempo check:** stride length (foot world travel per cycle in Blender)
   vs game speeds recorded in audit output; chosen timeScales documented.
4. **Game:** build clean; browser — hero walks with mannequin gait (burst
   frames), cash-bag carry shows bag in hands + carry gait, NPC carriers
   visible on sidewalks with bags; console clean; FPS spot-check.

## Builder's calls (defaults unless you object)

- Hero keeps authored `Run`/`Idle`; only `Walk` is replaced + `WalkCarry` added.
- NPC run/flee = Walk clip time-scaled up (no separate run bake; mannequin has none).
- Marco carries the cash bag from mission start (bag visible in his hands while
  fleeing pre-knockdown; drops on knockdown as today).
- Civilian carriers: every 6th spawned civilian + beachgoers excluded.
- Carry prop: reuse existing cash-bag mesh look (green bag) for player/Marco;
  plain cardboard box prop for civilian carriers.
- Sprint/jump/dodge while carrying: sprint capped to walk speed; other
  actions unchanged (overlays on carry base).
