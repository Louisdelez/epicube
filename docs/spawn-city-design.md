# Epicube — Spawn City Design Document
*Codename: **NEXUS** (a working name for this doc only — it is never written or pixel-arted in-world).*

A complete design + build plan for an Epicube **spawn city**: a sleek near-future "energy city"
that expresses the server's identity through **architecture and light**, not through text or a logo.

> **Hard constraints (from the brief):**
> - ❌ No "EPICUBE" written anywhere, no pixel-art of the name/logo.
> - ✅ A real **city** as spawn (districts, streets, buildings), not a single platform.
> - ✅ Stays in the **server's art direction** (modern/tech, energy, deep indigo/blurple).

---

## 1. Vision & concept

A **clean near-future city built on energy** — think *sleek cyberpunk, not grungy*. Glass towers and
geometric volumes lit from within by indigo/cyan light, energy conduits running through the streets,
floating walkways, canals of glowing water. It feels **alive and powered** (the Aegis "powered claims"
fantasy made into a place), yet **livable** as a survival hub (markets, gates to the wild, plazas).

The identity is carried by a **visual grammar**, not by writing the name:
- the **cube/geometric motif** becomes the architectural language (cubic volumes, square arches, grid plazas, floating cubes as art),
- **energy** becomes decoration (beacon cores, conduits, glowing seams, "battery" towers),
- the **indigo→cyan light gradient** is the signature palette everywhere.

A player joining should think *"this server is serious and has a world"* in the first 3 seconds, then
intuitively find where to go next.

---

## 2. Art direction & palette

Grounded in the server DA (site `#5865f2` blurple, dark indigo canvas) and the "sci-fi city" research
(glass + metal + neon, deep blues/purples, geometric shapes, sea-lantern/glowstone lighting).

| Role | Blocks |
| --- | --- |
| **Dark structure** | polished deepslate (+ tiles, bricks, chiseled), polished blackstone (+ bricks), deepslate |
| **Light structure** | smooth quartz, quartz (block/pillar/bricks), calcite, white concrete |
| **Metal / tech** | iron blocks, oxidized/weathered **copper** family (bulbs, grates), waxed copper, lightning rods |
| **Glass (signature)** | **blue** + **light-blue** + **cyan** stained glass (+ panes), tinted glass, clear glass |
| **Energy glow** | **sea lanterns**, end rods, amethyst (block + clusters + budding), glowstone, soul lanterns (blue flame), lapis block, blue ice; **beacons** for vertical light |
| **Accents** | prismarine family (dark prismarine, prismarine bricks), crying obsidian, chiseled bookshelf, copper bulbs |
| **Nature (the survival touch)** | grass/moss, azalea + flowering azalea, leaves (oak/spruce/cherry for soft pink contrast), water, lily pads, hanging roots |
| **Roads / ground** | polished deepslate + blackstone grid, with cyan-glass + sea-lantern "circuit" seams |

**Rules of the palette:** dark base (deepslate/blackstone) → white relief (quartz/calcite) → **blue/cyan
glass + sea-lantern glow** as the constant accent. Copper adds warmth so it isn't cold. Greenery + water
keep it from feeling sterile. Avoid: medieval wood/stone-brick villages, rainbow colors, redstone-lamp spam.

---

## 3. Spawn UX & functional requirements

From the "good spawn" research: **first impression, flow, function, no lag, theme.**

1. **First impression** — players spawn facing the central landmark; the city opens up around them.
2. **Wayfinding** — a clear **central plaza** with the landmark, and **4 cardinal avenues** leading to the
   4 districts + the **gates to the wild**. You always see where to go next. Floor "light circuits" guide the eye.
3. **No text walls** — information is delivered by **hanging signs at kiosks** and small **holographic
   text displays** (already proven to work with forceload), placed *contextually* (a sign at the market, a
   sign at the wild gate), never a giant wall of rules.
4. **Function over decoration** — every district *does* something: market (ties to `/ah`), transit (gates),
   civic (rules/help kiosk + `/cargo` web-link kiosk), energy district (theme + the Aegis showcase).
5. **Safety** — the whole city is **protected** (spawn-protection radius and/or an Aegis claim), no PvP,
   no block break/place inside; the wild starts past the gates.
6. **Performance** — keep it **lag-free**: forceload only the city chunks, cap decorative entities
   (block/text displays) to a sane number, prefer blocks over entities, no heavy redstone, no mob spawning
   inside (light it fully + `spawn-protection`).
7. **Accessibility** — flat, walkable streets; ramps/stairs not jumps; the spawn point on solid ground.

---

## 4. Macro layout & zoning

A **radial-grid hybrid**: a circular/octagonal city core for drama, on a grid for readability.

```
                 N  ── Gate to the Wild ──
                 │            (Transit district)
        ┌────────┼────────┐
        │  CIVIC │ ENERGY  │
   W ───┤   ░░░  ●  ░░░    ├─── E   ● = Central Plaza + Landmark + SPAWN
   Gate │  MARKET│ PARK    │   Gate
        └────────┼────────┘
                 │
                 S  ── Gate to the Wild ──
```

- **Central Plaza (the Core)** — the heart: the landmark monument, the spawn point, and the 4 gateways to
  the avenues. Radius ~20–24. This is the "wow" moment.
- **4 main avenues** (N/E/S/W) — wide illuminated streets with light-circuit floors and tree/lamp rows,
  each leading from the plaza to a district and onward to a **city gate**.
- **4 districts** in the quadrants (see §5).
- **Ring boulevard / canal** — a circular street (or glowing canal) at the city edge ties the districts
  together and frames the silhouette.
- **4 city gates** — monumental arches where the city ends and the **wild** begins (with a warning sign).
- **Vertical tiers** — plaza level (0), elevated walkways (+6/+8) between towers, tower tops (+20/+30) for
  skyline. Height discipline (research): low at the rim, tall toward the center.

**Footprint:** target a square **~120×120** to **160×160** blocks (medium-large, impressive but buildable
and lag-safe). Centered on the current spawn region (≈ `32, -64`), built on a prepared terrace.

---

## 5. The districts

Each quadrant is a themed quarter with a job. ~50×50 each.

### 5.1 Central Plaza — *the Core*
- A geometric **energy monument**: a stepped pedestal with a **floating cube / shard** of glass + amethyst
  glowing from within, a **beacon** sending a blue beam skyward, a ring of tilted block-display "shards"
  orbiting it. (This is the brand expressed as *art*, not as a logo.)
- The **spawn point** sits at the plaza's south edge, facing the monument and the city beyond.
- 4 **gateway arches** open onto the avenues.
- Floor: dark deepslate mandala with concentric cyan-glass + sea-lantern rings.

### 5.2 Market District (SW) — *the Bazaar*
- Ties to the player economy (`/ah`): rows of **modern stalls / shopfronts** under a glass canopy, a
  covered market hall, small plazas with seating. Kiosk sign: *"/ah — auction house"*.
- Optional: a few **rentable display plots** for players (future).

### 5.3 Civic District (NW) — *the Forum*
- The **help/onboarding** quarter: a sleek info hall with **hanging-sign kiosks** (rules, commands,
  voice-chat), a **`/cargo` web-link kiosk** (link your Minecraft to the web game), and a wall of
  **holographic** quick-tips (text displays). Clean, official, calm.

### 5.4 Energy District (NE) — *the Grid*
- The **Aegis/energy showcase**: "battery" towers, **generator** structures, glowing **conduits** running
  along the ground and up the walls, force-field-style glass domes. The most overtly *tech* quarter — this
  is where the server's "powered" identity is loudest.

### 5.5 Park / Canal (SE) — *the Green Core*
- The **breathing space**: a park with azalea/cherry trees, **canals of glowing blue water**, lily pads,
  benches, a small reflecting pool. Keeps the city from feeling sterile and gives the survival/nature note.

### 5.6 Transit (the gates, all 4 sides) — *the Threshold*
- Monumental **gate arches** where each avenue meets the wild. A **"You are leaving the protected city →
  the wild begins"** sign, a small staging area, and a clean ramp down to terrain.

---

## 6. Landmark buildings (skyline)

- **The Core Monument** (plaza) — the floating energy cube + beam (§5.1).
- **2–4 signature towers** — slender glass+deepslate towers (15–30 tall) with copper crowns and
  sea-lantern seams; they make the skyline and host the elevated walkways.
- **The Grand Gates** (×4) — tall geometric arches with glowing keystones.
- **A skybridge / elevated promenade** linking towers over the avenues (+8), with glass railings.
- **A canal aqueduct** or a fountain feature in the park.

No building writes the name; the **silhouette + light** are the brand.

---

## 7. Lighting design

- **Constant accent:** sea lanterns + cyan/blue glass embedded in floors, seams and cornices → the whole
  city glows indigo at night (research: lighting = the futuristic ambiance).
- **Verticals:** beacon beams (plaza + maybe gate spires), end-rod "antennae" on towers.
- **Warm balance:** copper bulbs / soul lanterns sparingly so it's not monochrome-cold.
- **Functional light:** the city is lit to **light level ≥ 8 everywhere** → zero mob spawns, no lag.
- **Day/night:** designed to read well at night (glow) *and* day (white quartz relief vs dark deepslate).

---

## 8. Functional integration (mechanics)

- **Spawn point:** centered on the plaza's south edge, facing the monument (`/setworldspawn` + yaw).
- **Protection:** `spawn-protection` radius covering the whole city **and/or** an **Aegis** protection
  claim (on-theme: the city is literally an Aegis-claimed zone — meta storytelling). No break/place/PvP inside.
- **Kiosks (hanging signs + holograms):** `/ah`, `/cargo` (web link), Simple Voice Chat note, rules,
  "leaving city → wild" at gates. Contextual, never a wall of text.
- **Gates → wild:** the only ways "out"; past them, normal survival.
- **Optional future hooks:** a board for events, a leaderboard display (web game ties), warp pads.

---

## 9. Scale, location & technical build plan

- **Location:** the current spawn region (≈ `32, -64`, overworld). Prepare a **terrace**: forceload, clear
  the volume, lay a flat foundation at a chosen `Y`. (We already forceload + datapack-build reliably.)
- **Size:** start **~120×120**; expandable. Plaza Ø ~44, districts ~50×50, gates at the rim.
- **Build method (hybrid — best of both):**
  1. **Datapack `function`s** for everything procedural & repeatable: terracing, road grid, light circuits,
     concentric plaza, tower shells, arches, lighting, and the **block/text-display** art/holograms. Runs
     headless in one `/function`, no client needed, fully regenerable. (Proven to work.)
  2. **WorldEdit** (now installed) for **organic / one-off shaping** you'll do in-game: smoothing terrain,
     `//sphere`/`//cyl` domes, gradients (`//set` with patterns), `//stack`, brushes, and detailing the
     hero buildings by hand. This is where *you* (or I, if we get a build context) refine the look.
  3. **Decorative entities** (block_display / text_display) for tilted shards, holograms, signage —
     **forceloaded** so they persist.
- **Why hybrid:** procedural = fast, consistent, regenerable structure; WorldEdit/hand = soul, organic
  detail, curves. A pure-procedural city looks robotic; a pure-hand city is huge work. Together = a real city.

### Build phases (roadmap)
1. **Terraform & foundation** — forceload, clear, flat terrace, district plot grid (datapack).
2. **Road grid + avenues + ring** — streets, light-circuit floors, curbs (datapack).
3. **Central plaza + Core monument** — pedestal, floating cube, beam, display halo (datapack + hand).
4. **Gates ×4** — the threshold arches (datapack + hand).
5. **District shells** — tower shells, market hall, civic hall, energy structures, park basin (datapack).
6. **Detailing pass** — facades, windows, copper accents, balconies, props (WorldEdit + hand).
7. **Greenery & water** — trees, azalea, canals, lily pads (datapack scatter + hand).
8. **Lighting pass** — sea-lantern seams, beams, ambient glow to level ≥8 everywhere (datapack).
9. **Functional pass** — spawn point, protection, kiosks/holograms, gate signs (datapack).
10. **Polish & QA** — walk it, fix gaps, check no mob spawns, cap entities, save + backup.

---

## 10. Performance & safety checklist

- Forceload **only** the city chunks; consider releasing once built (blocks persist; displays saved).
- Cap decorative **entities** (target < ~60 displays total); prefer blocks.
- **Full lighting** (≥8) + `spawn-protection` → no mob spawns, no grief, no lag.
- No heavy redstone, no ticking farms at spawn.
- **Backup** the region before/after each phase (we already do this).

---

## 11. Decisions for you (so I build the right city)

1. **Size:** compact (~100²), standard (~130²), or grand (~160²+)?
2. **Vibe intensity:** *clean modern-tech* (subtle) vs *full cyberpunk neon* (loud)?
3. **Functional shops:** decorative stalls only, or real player-rentable plots later?
4. **Greenery amount:** minimal (sleek) vs generous (park-heavy)?
5. **Protection:** vanilla `spawn-protection` vs an **Aegis** claim (on-theme) vs both?
6. **Build split:** I do the full procedural pass; you refine hero buildings with WorldEdit — or I attempt
   the whole thing procedurally?

Once you pick, I generate the datapack phases and build it step by step (verifying each), exactly like the
current Nexus, but at city scale.

---

*Sources / grounding:* server spawn best-practices (first impression, flow, function, no-lag, theme) and
modern/futuristic city design (districts, grid, glass+neon, deep blues/purples, geometric shapes, lighting).
