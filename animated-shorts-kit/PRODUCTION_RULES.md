# Production Rules (Videos 10–100)

Locked in from creator review of `09_decoy_coffee`:

1. **Direct Character Close-Up + Bold Victory/Reaction Pose**
   - Whenever the script calls out a character beat (e.g., *"until the barista smiles"*, *"he realizes"*, *"the manager laughs"*), cut cleanly to a tight `MCU`/`CU` directly on **that character's face** (clear front angle, no posts/props blocking).
   - Pair it with an unmistakable, expressive pose + face (`proud`, `cheer`, `wink`, `flex`, `smug`, `smirk`, `grin`, `shock`) — never subtle or static.

2. **Story-Matched Location (Stop Defaulting to Downtown Street)**
   - Match the environment directly to the topic. Do **not** drop indoor businesses (café, cinema, office, restaurant, bank, bedroom) out on the `downtown` sidewalk.
   - Build bespoke indoor rooms/sets in `set.tsx` (walls, lighting, props, `INTERIOR.shots` in `look.ts`) or use the matching kit (`grocery` inside, `streetcar`, `downtown` outdoors).

3. **Multi-Location Pacing (At Least 2 Distinct Locations Per Short)**
   - Never keep an entire 26–37s Short parked at one single counter or sidewalk.
   - Cut between **2+ distinct locations** (e.g., café interior ↔ checkout/outside sidewalk, or grocery aisle ↔ home kitchen, or cinema lobby ↔ theater seats) so visual variety spikes on the turn/reveal.

4. **Layered, Alive Backgrounds (2.5D/3D Craft Standard)**
   - Never leave flat single-color walls or empty rooms behind characters.
   - Stack **3 depth layers**: (1) textured far walls/windows/posters/curtains, (2) architectural mid-ground framing (pillars, sconces, machines, tiered seats), and (3) foreground hero action.
   - Populate public venues (cinemas, cafés, malls, streets) with **animated background crowds** (varied staggered breathing/head-bob/props kept cleanly outside the hero aisle).
   - Add **fake additive volumetric light shafts**, **drifting dust motes**, and **practical glowing lights** so the kit's Bloom/AO/Ink/DOF pipeline pops without slowing mobile/SwiftShader renders.

5. **Retention Graph Patches (From `09_decoy_coffee`: 8.7K views, 75.8% stayed, 94.4% APV, 18 comments)**
   - **Patch #1 — Cut Slow Setup (0:00–0:08 step-down):** Put all numbers/proof visually on screen at Frame 1 and compress the setup from ~8s down to **≤ 4s** so we lock flat at ~90%+ instead of dropping through 0:08.
   - **Patch #2 — Kill the Final 4-Second Cliff (0:31–0:35 drop from ~80% → 35%):** Never give a slow 4.4s outro. Fire a **≤ 1.8s** frictionless **`Yes or no?`** (or 1-word choice) question right at the climax and cut **instantaneously** into `"Because—"` so viewers loop back into Frame 1 before swiping (targeting **105–115%+ APV**!).


