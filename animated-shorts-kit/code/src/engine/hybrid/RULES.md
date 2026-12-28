# Hybrid Animation Rules (NoCodeHack + animated-shorts-kit)

Exact system rules ported from `github.com/nocodehack/animation-engine` into `src/engine/hybrid/` for every Short rendered inside `animated-shorts-kit`:

1. **Camera Spline & Continuous Motion (`cameraMath.ts`)**
   - Smooth position, direction, focus distance, vertical FOV, and bank with Gaussian width `sd = 0.145s`.
   - Keep cameras **alive through every beat** (push, arc, dolly, whip, gentle bank roll — no static dead holds).
   - Smoothness gate: **`isolatedJerkPct < 5%`**, **`isolatedRotationDeg < 0.1°`**.
   - Every character callout in narration (*"until the chef smirks"*) gets a **direct unobstructed `MCU`/`CU`** on that character's face (`counter <= 0.62m` waist height so chins at `0.84m` & eyes at `1.11m` stay wide open!).

2. **Body Rhythm & Stickman Motion (`NCH_RULES` + `nchWalkCycle`)**
   - Foot-planted cadence `2.3`, bob `0.07 * sin(phase*pi)^2` (`0.14` run), lean `0.043` (`0.16` run), bank `0.054 * cos(phase*pi)`.
   - Expressive gesture envelopes: `sin(pi * ease(start, end, t))`.
   - Every background crowd member / secondary character moves on staggered sine phases (never frozen statues).

3. **Lighting & Rim Contrast (`lighting.ts`)**
   - Use exact `MOOD_PRESETS` (`dawn`, `noon`, `dusk`, `night`, `alpine`) for high-contrast warm/cool scene separation.
   - Rim light edge target: **≥ +20% brighter** than adjacent cheek (`nchRimGainPass`).

4. **Layered 2.5D/3D Set Standard**
   - Stack **3 depth layers**: (1) richly illustrated far walls/windows/posters/curtains, (2) architectural mid-ground framing (pillars, wood-fire ovens, glowing shelves, sconces, packed tiered booths/crowds), and (3) foreground hero action.
   - Include **fake additive volumetric light shafts**, **drifting dust/steam/spark motes**, and **at least 2 distinct story-matched indoor locations** per Short.

5. **Retention Graph Standard (from `09_decoy_coffee`: 8.7K views, 75.8% stayed, 94.4% APV)**
   - **≤ 4s setup** with all comparison numbers visible on **Frame 1**.
   - **Flat reveal middle** with dynamic 3D visual proof morphing/overlaying right on the spoken words.
   - **≤ 1.8s outro** firing a frictionless **`Yes or no?`** question straight into **`Because—`** looping into Frame 1.
