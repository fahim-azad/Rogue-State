# Frontier + Hero Pilot — Blender finishing, interior, glass, doors, character motion

**Date:** 2026-12-27 · **Status:** awaiting approval · **Approach:** A (pilot on the open Blender scene)

## Intent and why

The game currently ships V4 hero cars as single fused meshes: no opening doors
(GT500/Corvette/Frontier/Hemi have no door pivots at all), glass and interior
are fused into the body shell, and bodywork is faceted. The player character
animates procedurally in code from a bind-pose T-pose rig with zero authored
clips. This pilot proves the full Blender recipe — split, pivot, smooth,
export, verify in game — on one car (the Frontier currently open in Blender)
and the player hero, so the remaining 11 vehicles and NPC rigs become a
repeatable rollout instead of new experiments each time.

## Goals

1. **Frontier car (Blender, open scene):**
   - Smooth finishing: smooth-by-angle shading on the shell (no subdivision blow-up); hard edges stay crisp.
   - Split the fused `SM_Body` into: painted shell, glass (`SM_GlassFront` windshield + rear/side fixed glass), interior (dash, console, seats, steering wheel, door cards), and two door assemblies.
   - Each door assembly = hinge pivot empty at the A-pillar front edge + outer skin + inner card + frame + side glass + handle, named `SM_Door_L` / `SM_Door_R` so existing game code detects and animates them (open ~65° swings, flush when closed).
   - Real door apertures cut in the shell with a retained frame rim; opening a door reveals the interior tub.
   - Export replacement `frontier_v4.glb` (old file backed up), same scale/orientation/naming contract as today (`SM_Wheel_FL/FR/RL/RR` untouched).
2. **Player hero (Blender, `v4_heroes.blend`):**
   - Keep the existing 17-bone `RIG_*` armature and skinned meshes.
   - Author three loopable clips: **Idle** (breathing, subtle sway, arms hanging), **Walk** (~0.9 s cycle, leg swing, knee bend, counter arm swing, hip sway/bob), **Run** (faster, forward lean, larger swing).
   - Export `player_male_v4.glb` containing the clips (named `Idle`, `Walk`, `Run`).
3. **Game wiring (small, targeted):**
   - Hero path in `humanRenderer.ts`: if clips exist, drive an `AnimationMixer` (play by pose, crossfade idle↔walk↔run); procedural posing stays as fallback and for combat/action overlays (see Decisions).
   - Door swing direction fix in `entityMesh.ts`: swing sign by pivot side (right-side doors currently swing into the body).
   - No other gameplay changes.

## Non-goals

- Other vehicles (Corvette, GT500, Hemi, V3 fleet) and other characters (female hero, NPCs) — rollout after pilot proof.
- A Blender-side door open/close *animation clip* export — the game already animates pivots procedurally (`doorOpenL/R`); Blender gets a visual swing test only.
- Rebuilding the hero mesh or rig; no new skeleton from scratch (existing rig is sound — names already match the game).

## Constraints

- **Never overwrite the user's unsaved Blender scene.** First step: `file save_copy` checkpoint (`frontier_pilot_backup.blend` in `assets-blender\`), verify manually, then edit the live scene via MCP (each MCP call is one undo step).
- **Game export contract (from `entityMesh.ts`):** door pivots detected by clean names `SM_Door_L/R` or `SM_Door_FL/FR`; wheels by `SM_Wheel_FL/FR/RL/RR`; paint recolor applies only to materials matching `/carpaint|car_paint_main|body1|material_116/i` — shell and door skins must keep a `body1`-family material name; glass keeps its existing `windows1` material datablock.
- **Poly budget:** total ≤ ~45k tris (today 34.8k). Smooth-by-angle + weighted normals only; no Subsurf in the export path.
- **Shell thickness trick:** cut the aperture slightly smaller than the door panel and keep a frame rim of shell faces, so no see-through paper-thin edges and no gap when closed.
- **Hero clips must keep bone names `RIG_*`** and rest pose identical to today's export, or the game's rig mapping/fallback breaks.

## Approaches considered

- **A. Surgery on the open Frontier + hero clips (chosen).** Proves the hardest V4 pipeline; reuses current work. Con: door cutting is fiddly, needs visual iteration.
- **B. V3 fleet first** (`fleet_showcase.blend` Corvo-class cars already have doors/interiors). Faster visible wins, but leaves V4 heroes unsolved and proves less.
- **C. Rebuild fresh** stylized car/character from primitives. Clean topology, but discards existing detailed models; highest effort and style risk.

## Verification gates

1. **Blender visual:** screenshots — doors closed flush from side 3/4; door open ~65° showing interior (dash, seats, wheel, card); front glass as its own object; tris counted.
2. **Export:** `frontier_v4.glb` replaced (`.bak` kept); `player_male_v4.glb` replaced with 3 animation clips listed.
3. **Game:** `npm run build` clean; browser demo — frontier parked/showcase renders with correct paint + glass, hero walk cycle visibly swings limbs from clips, zero console errors; FPS spot-check unchanged (~50+).

## Decisions from builder review (2026-12-27)

1. **Pose precedence (builder-settled):** locomotion clips own idle/walk/run
   completely — no procedural stride overlay and no `bodyRoot` bounce/sway on
   top (that would double-swing). Combat/action poses (jump, pistol/gun,
   block, punch, kick, slash, dodge, hands_up) keep today's procedural
   overlays applied *after* `mixer.update()` on top of the idle/walk base
   clip; knocked/tumble keep the whole-body root rotation. Every clip keys
   all 17 bones, so the mixer resets bones each frame and overlays cannot
   accumulate. Female hero (no clips) keeps the existing procedural path.
2. **Locomotion tempo/ownership (builder-settled):** clips own hips
   bob/sway/lean. Durations match the game's existing `walkPhase` rates so
   footstep timing is preserved: Walk loop 0.748 s (8.4 rad/s), Run loop
   0.491 s (12.8 rad/s), Idle loop 3.2 s. Game free-loops clips at
   `timeScale = 1`; stride amplitudes authored to nominal speeds.
3. **Door pivot contract (verified from working V3 GLBs):** hinge pivots have
   **identity rest rotation**, panel extends rearward (-Z in glTF space),
   front edge at the A-pillar. Blender empties must export to exactly that.
   `Frontier` naming follows its wheels: `SM_Wheel_FL` sits at Blender +X, so
   its driver door is `SM_Door_L` at +X. **Bug found:** game code adds
   `+angle` to both doors, so +X-side doors swing into the body; pilot wiring
   fix: sign from pivot side (`-sign(pivot.x)`), captured at vehicle creation.
4. **Flush-fit acceptance (builder-settled):** target is flush *in game after
   auto-shift*, not only in Blender. After export, replicate the game's
   measurement offline (python), pre-compensate the Blender pivot by the
   predicted shift, re-export; acceptance = predicted shift < 5 mm and a
   closed-door screenshot in game.

## Builder's calls (defaults I will take unless you object)

- Interior detail = the already-modelled dash/console/seats/wheel split out by material + door cards; no new interior modelling beyond door cards and aperture rim.
- Door swing test in Blender is visual only (rotate pivots, screenshot); exported GLB ships doors closed.
- Walk/run clip authoring: mathematically generated keyframes (sine gait curves on pose bones) with smoothing, then visual polish passes at sampled frames — no mocap external data.
- Female hero gets the same clips by symmetry of rig naming in rollout phase (not pilot).

## Rollout after pilot proof (separate decisions)

Corvette → GT500 → Hemi-Cuda (same surgery), V3 fleet smooth/flush pass
(doors exist; +4cm proud fix verified in Blender), female hero clips,
NPC rigs (Ben/Rani/Saturno/Yago/M011/RealisticMan) idle/walk/run clips
authored per-rig with the same pivot/clip naming discipline.
