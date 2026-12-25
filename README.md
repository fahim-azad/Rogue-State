# Rogue State — Palmera City

A sunny low-poly Three.js open-world GTA web clone built completely in code (boxes, prisms, procedural canvas textures, and Web Audio synthesis) with a modern GTA V React HUD overlay.

## Running Locally

```bash
cd webapp
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### URL Parameters
- `?demo=1` — Autonomous attract mode where a bot plays **Hot Wheels** end to end.
- `?hour=12.5` — Set starting time of day (0–24; defaults to `16.5` golden hour).
- `?menu=map` — Opens straight into the pause menu `MAP` tab.
- `?fresh=1` — Ignores any saved `localStorage` progress.

## Architecture & File Map

Game logic in `webapp/src/game/` is completely **DOM-free** (fixed 60 Hz simulation, zero `window`/`document`/`three` imports).

```
webapp/src/
├── App.tsx                       # Mounts renderer, audio, input loop, localStorage, HUD
├── audio/SoundEngine.ts          # Web Audio synthesizer (engine, sirens, SFX, fanfares)
├── game/
│   ├── brand.ts                  # Names, fonts, palette, words, sky colors, economy
│   ├── types.ts                  # Shared simulation types, events, HudSnapshot
│   ├── math.ts                   # Vector/angle helpers, PRNG, AABB collisions
│   ├── engine.ts                 # Fixed 60 Hz GameEngine orchestrator
│   ├── data/
│   │   ├── city.ts               # 8×8 grid, districts, special lots, street names
│   │   ├── vehicles.ts           # Fictional makes & arcade handling specs
│   │   ├── people.ts             # Player, mission givers, Marco, palettes
│   │   └── missions.ts           # Hot Wheels, Rush Hour, Debt Collector
│   ├── world/
│   │   ├── cityLayout.ts         # Deterministic buildings, park, harbor, hills, colliders
│   │   ├── roadGraph.ts          # Right-hand lane graph & A* GPS routing
│   │   └── sky.ts                # Time-of-day sky & lighting interpolation
│   ├── entities/
│   │   ├── player.ts             # On-foot movement, jump, car door entry, bail tumble
│   │   ├── vehicle.ts            # Arcade driving, drifts, body roll, crashes
│   │   ├── traffic.ts            # Pure-pursuit traffic AI & police chase driving
│   │   └── pedestrian.ts         # Sidewalk loops, fleeing, knockdowns, recovery
│   └── systems/
│       ├── wanted.ts             # Crime detection, 1–5 stars, LOS evasion, spawns
│       ├── combat.ts             # Fists, pistol soft lock-on, cop shooting/cuffing
│       ├── missions.ts           # Mission markers, checkpoints, timers, rewards
│       ├── camera.ts             # Orbit, chase cam, wall pull-in, wasted crane shot
│       └── demoBot.ts            # Autonomous ?demo=1 bot
├── renderer/
│   ├── textures.ts               # Procedural canvas window facades, night maps, signs
│   ├── cityMesh.ts               # City roads, crosswalks, buildings, park, beach, hills
│   ├── entityMesh.ts             # Box-built characters & vehicles with lights/wheels
│   ├── skyMesh.ts                # Sky dome shader, sun disc, stars
│   └── GameRenderer.ts           # Three.js WebGLRenderer, ACES, dynamic shadows, FX
└── hud/
    ├── Radar.tsx                 # Rotating rounded radar, GPS route, blips, health/armour
    ├── TopRightHud.tsx           # Weapon/ammo, 5 wanted stars, money + delta, mission rows
    ├── Banners.tsx               # Subtitles, title cards, passed/failed, wasted/busted, help
    ├── PauseMenu.tsx             # Interactive MAP, BRIEF, STATS, SETTINGS
    ├── TouchControls.tsx         # Mobile virtual stick & action buttons
    └── HudOverlay.tsx            # Complete GTA V HUD overlay
```

## Remix Ideas
- **Reskin the city**: Edit `webapp/src/game/brand.ts` for new names, palettes, sky moods, or HUD wording.
- **Add new cars**: Add an entry in `webapp/src/game/data/vehicles.ts` and include it in `TRAFFIC_KINDS`.
- **Add a story mission**: Append a `MissionDef` in `webapp/src/game/data/missions.ts` and handle its stages in `webapp/src/game/systems/missions.ts`.
- **Customize districts**: Rearrange `DISTRICT_GRID` and `SPECIAL_LOTS` in `webapp/src/game/data/city.ts`.
