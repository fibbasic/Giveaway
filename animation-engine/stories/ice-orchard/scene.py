"""The Farmer Who Froze His Own Oranges — Step 4 Hardest Shot (Beat 6: The Hillside Freeze).

Audio cut: 40.647 s ("Then") -> 52.747 s ("what?") = 12.10 s (363 frames @ 30 fps).
Every cue is locked to real ElevenLabs word timings in stories/ice-orchard/words.json.
v2: Hands computed strictly in Hector's local body frame (zero crossed arms / hyperextension) + 21-key banked camera.
"""

from math import cos, pi, sin
from pathlib import Path

import numpy as np

from engine.animation import turn
from engine.camera import Shot
from engine.characters import CharacterSpec, pose
from engine.core import V, ease, eye3, roll, rot, tilt
from engine.environments import bank, frost, house, lantern, pine, terrain
from engine.scene import Scene

# Key scene-local cue times (narration_time - 40.647)
AUDIO_START = 40.647
T_SPUTTER = 43.596 - AUDIO_START   # 2.949 s ("sputtered")
T_DRY = 44.049 - AUDIO_START       # 3.402 s ("dry,")
T_STIFF = 45.883 - AUDIO_START     # 5.236 s ("stiff")
T_BOARDS = 46.313 - AUDIO_START    # 5.666 s ("boards,")
T_HILL = 47.427 - AUDIO_START      # 6.780 s ("hillside")
T_SNAP = 47.880 - AUDIO_START      # 7.233 s ("snapped")
T_SOLID = 48.240 - AUDIO_START     # 7.593 s ("solid.")
T_FROZEN = 49.320 - AUDIO_START    # 8.673 s ("Frozen")
T_ORANGES = 49.738 - AUDIO_START   # 9.091 s ("oranges")
T_DROP = 50.167 - AUDIO_START      # 9.520 s ("dropped")
T_MARBLES = 50.736 - AUDIO_START   # 10.089 s ("marbles.")
T_WAIT = 52.048 - AUDIO_START      # 11.401 s ("Wait,")

SHADER = (Path(__file__).parent / "orchard.glsl").read_text(encoding="utf-8")

# Hector — rich rival farmer (crimson coat, dark boots, smug -> squint -> shocked!)
hector = CharacterSpec(
    "Hector",
    style="swept",
    skin="#f5dec8",
    body="#8c2329",
    clothes="#f0e4cd",
    hair="#2e1f1a",
    hat="#471d22",
    cheek="#ea7d72",
    eyes="#1a121f",
    mouth="#281422",
    ratio=1.06,
    band=(1.02, 1.10),
    expression="smile",
)

# Exact rig constants from engine/characters/__init__.py for swept style
HECTOR_HIP_H = 1.36
HECTOR_YAW = -2.45
HECTOR_POS = (1.55, 7.2)


def ground_y(x, z):
    """Steep hillside sloping down to a valley dip (z=13..21), rising to Milo's opposite ridge (z=21..42)."""
    x = np.asarray(x, dtype=float)
    z = np.asarray(z, dtype=float)
    hector_slope = np.maximum(0.0, (13.0 - z) * 0.24)
    milo_ridge = np.maximum(0.0, (z - 21.0) * 0.29)
    ripple = 0.08 * np.sin(x * 0.24) * np.cos(z * 0.17)
    base = hector_slope + milo_ridge + ripple
    # Flat bench around Hector's planted boots so soles stay rock solid (< 2 px slip)
    bench = np.exp(-((x - HECTOR_POS[0]) ** 2 + (z - HECTOR_POS[1]) ** 2) / 3.8)
    bench_h = (13.0 - HECTOR_POS[1]) * 0.24
    return base * (1.0 - bench) + bench_h * bench


def h(x, z):
    return float(ground_y(x, z))


# Orchard layout: clean central sightline corridor (x in [-1.5, +1.5]) kept completely open
# so the sweeping camera NEVER clips into any trunk or canopy!
HECTOR_TREES = [
    (-3.9, -3.0, 1.10),
    (3.2, -2.4, 1.12),
    (-3.5, 1.2, 1.08),
    (3.3, 1.4, 1.10),
    (-3.4, 4.9, 1.06),
    (4.6, 5.0, 1.04),
    (-5.8, -0.4, 1.14),
    (5.8, 1.8, 1.02),
]

# Milo's protected sparkling orchard across the valley (z = 25..35)
MILO_TREES = [
    (-6.0, 26.8, 1.15),
    (-2.2, 26.2, 1.22),
    (1.8, 26.5, 1.18),
    (5.8, 27.0, 1.15),
    (-4.4, 31.2, 1.26),
    (-0.2, 30.8, 1.30),
    (4.0, 31.5, 1.24),
    (7.8, 32.2, 1.18),
]

HERO_POT = (-0.85, 1.25)
SECOND_POT = (1.55, 0.25)


def _build_oranges():
    """48 crisp oranges: 32 hanging on Hector's flanking rows + 16 cascading straight down the open chase corridor."""
    rng = np.random.default_rng(1962)
    items = []
    # Flanking rows hanging from branches & rolling diagonally toward the open center lane
    for ti, (tx, tz, sc) in enumerate(HECTOR_TREES):
        gy = h(tx, tz)
        for _ in range(4):
            ang = rng.uniform(-2.6, 2.6)
            rad = rng.uniform(0.75, 1.22) * sc
            oy = gy + rng.uniform(1.65, 2.65) * sc
            ox = tx + cos(ang) * rad
            oz = tz + sin(ang) * rad
            rel = T_FROZEN + rng.uniform(0.0, 0.85)
            # Bias X velocity inward toward center lane so oranges converge visibly on screen
            vx = -np.sign(ox) * rng.uniform(0.35, 1.05)
            vz = rng.uniform(2.8, 4.8)
            items.append((ox, oy, oz, rel, vx, vz, rng.uniform(0.16, 0.23), rng.uniform(0, 6.28)))
    # Hero foreground wave bouncing right down the central slope past Hector's boots!
    for j in range(16):
        ox = rng.uniform(-1.35, 1.15)
        oz = rng.uniform(1.8, 5.8)
        oy = h(ox, oz) + rng.uniform(1.6, 2.6)
        rel = T_FROZEN + rng.uniform(0.05, 0.72)
        vx = rng.uniform(-0.32, 0.32)
        vz = rng.uniform(3.2, 5.1)
        items.append((ox, oy, oz, rel, vx, vz, rng.uniform(0.17, 0.24), rng.uniform(0, 6.28)))
    return items


ORANGES = _build_oranges()


def hector_hand(hip, A, d, t):
    """Exact local-body-frame hand placement (verified: zero chest crossing, dist <= 0.65 u)."""
    panic = ease(T_SNAP - 0.15, T_SNAP + 0.35, t)
    worry = ease(T_SPUTTER, T_STIFF, t)
    # Local body frame: +X is left (d=+1), -X is right (d=-1), +Y is up (shoulders at 0.872), +Z is forward!
    lx = d * (0.50 + 0.08 * worry + 0.12 * panic)      # always strictly same side as d (never crosses!)
    ly = 0.06 + 0.32 * worry + 0.56 * panic + 0.03 * sin(t * 14.0) * panic
    lz = 0.12 + 0.16 * worry + 0.14 * panic
    return hip + A @ V(lx, ly, lz)


def citrus_tree(m, tx, tz, sc=1.0, protected=False, blanket=False, freeze_k=0.0):
    gy = h(tx, tz)
    o = V(tx, gy, tz)
    m.rod(o - V(0, 0.25, 0), o + V(0, 1.45 * sc, 0), 0.14 * sc, 22, 0, 10)
    leaf_k = 87 if protected else 82
    puffs = [
        (V(0.0, 2.15 * sc, 0.0), (1.26 * sc, 1.0 * sc, 1.22 * sc)),
        (V(-0.6 * sc, 1.9 * sc, 0.32 * sc), (0.84 * sc, 0.72 * sc, 0.82 * sc)),
        (V(0.62 * sc, 1.95 * sc, -0.2 * sc), (0.86 * sc, 0.74 * sc, 0.84 * sc)),
        (V(0.1 * sc, 2.66 * sc, 0.16 * sc), (0.80 * sc, 0.65 * sc, 0.78 * sc)),
    ]
    for off, sz in puffs:
        m.ball(o + off, sz, leaf_k, 0, eye3, 14, 10)

    if protected:
        rng = np.random.default_rng(int((tx + 50) * 100 + tz))
        for _ in range(8):
            a = rng.uniform(0, 2 * pi)
            r = rng.uniform(0.75, 1.18) * sc
            m.ball(
                o + V(cos(a) * r, rng.uniform(1.65, 2.55) * sc, sin(a) * r),
                (0.24 * sc, 0.24 * sc, 0.24 * sc),
                83,
                0,
                eye3,
                10,
                8,
            )
        sp = o + V(1.32 * sc, 0, 0.32 * sc)
        m.rod(sp, sp + V(0, 3.2 * sc, 0), 0.05, 48, 0, 6)
        m.ball(sp + V(0, 3.26 * sc, 0), (0.12, 0.08, 0.12), 48, 0, eye3, 8, 6)
    else:
        if blanket:
            drop = 0.2 * freeze_k
            m.shape(
                o + V(0, 1.48 * sc + drop, 0),
                [1.48 * sc, 1.38 * sc, 1.06 * sc, 0.36 * sc],
                [0.0, 0.45 * sc, 1.08 * sc, 1.42 * sc],
                84,
                0,
                roll(0.08 * sin(tx)),
                16,
            )
        # Hanging icicles grow dramatically across ALL Hector trees as freeze hits
        if freeze_k > 0.08:
            n_ic = 10 if blanket else 7
            ring_r = 1.32 * sc if blanket else 1.12 * sc
            for k_ic in range(n_ic):
                a = k_ic * 2 * pi / n_ic + tx
                ic_len = (0.28 + 0.54 * freeze_k) * (0.65 + 0.35 * sin(k_ic * 2.1))
                frost(m, o + V(cos(a) * ring_r, 1.56 * sc, sin(a) * ring_r), ic_len)


def smudge_pot(m, px, pz, flame_level, t):
    gy = h(px, pz)
    o = V(px, gy, pz)
    m.shape(o, [0.46, 0.56, 0.52, 0.24], [0.0, 0.36, 0.58, 0.88], 85, 0, eye3, 18)
    m.shape(o + V(0, 0.82, 0), [0.22, 0.18, 0.18, 0.23], [0.0, 0.22, 0.86, 0.94], 85, 0, eye3, 16)
    if flame_level > 0.04:
        for i in range(6):
            a = i * pi / 3
            m.ball(o + V(cos(a) * 0.48, 0.54, sin(a) * 0.48), (0.08, 0.06, 0.08), 86, 0, eye3, 8, 6)
        flick = 0.88 + 0.18 * sin(t * 21.0 + px)
        fh = 0.92 * flame_level * flick
        fr = 0.22 * (0.45 + 0.55 * flame_level)
        m.shape(
            o + V(0, 1.72, 0),
            [fr, fr * 0.72, 0.02],
            [0.0, fh * 0.55, fh],
            86,
            0,
            roll(0.11 * sin(t * 14.0)),
            12,
        )
    if flame_level > 0.02:
        m.air.smoke(o + V(0, 1.85, 0), t, r=0.58 + 0.58 * flame_level)
    elif T_SPUTTER <= t <= T_DRY + 2.8:
        age = (t - T_SPUTTER) / 3.2
        m.air.powder(o + V(0, 1.82, 0), min(0.99, age), 1.45)


def world(m):
    xs = np.linspace(-38, 38, 70)
    zs = np.linspace(-22, 58, 78)
    terrain(m, xs, zs, ground_y)

    # Framing alpine pines behind ridges
    for i, (px, pz, ph) in enumerate([
        (-9.5, -5.5, 6.4), (-5.8, -7.2, 5.8), (8.8, -5.2, 6.6),
        (-11.0, 29.0, 7.2), (11.5, 31.0, 7.6), (0.0, 41.0, 8.2),
    ]):
        pine(m, V(px, h(px, pz), pz), ph, i)

    # Frost snowbanks framing the slope edges
    for bx, bz, sx, sy, sz in [
        (-5.2, 3.2, 2.2, 0.45, 1.6),
        (5.6, 7.6, 2.4, 0.48, 1.8),
        (-4.0, 12.6, 3.1, 0.52, 2.1),
        (4.4, 13.8, 2.9, 0.50, 2.0),
    ]:
        bank(m, V(bx, h(bx, bz) - 0.1, bz), (sx, sy, sz))

    # Wooden split-rail orchard fence edging left ridge
    for fi in range(7):
        fx = -4.9
        fz = -2.0 + fi * 2.1
        fy = h(fx, fz)
        m.rod(V(fx, fy - 0.1, fz), V(fx, fy + 1.05, fz), 0.065, 44, 0, 6)
        if fi < 6:
            nz = fz + 2.1
            ny = h(fx, nz)
            m.rod(V(fx, fy + 0.85, fz), V(fx, ny + 0.85, nz), 0.045, 44, 0, 6)
            m.rod(V(fx, fy + 0.44, fz), V(fx, ny + 0.44, nz), 0.045, 44, 0, 6)

    # Milo's warm orchard house & glowing lanterns on opposite ridge
    house(m, V(-1.0, h(-1.0, 37.2), 37.2), w=7.0, h=5.8, c=0.35, shop=False)
    for lx, lz in [(-4.2, 25.0), (-0.4, 24.6), (3.6, 25.2), (-2.0, 29.8), (2.2, 30.2), (5.8, 29.6)]:
        ly = h(lx, lz)
        m.rod(V(lx, ly, lz), V(lx, ly + 2.45, lz), 0.055, 35, 0, 6)
        lantern(m, V(lx, ly + 2.5, lz))

    # Milo's sparkling ice-armored grove
    for tx, tz, sc in MILO_TREES:
        citrus_tree(m, tx, tz, sc=sc, protected=True)


def animate(m, t):
    flame_pot1 = 1.0 - ease(T_SPUTTER - 0.35, T_SPUTTER + 0.25, t)
    flame_pot2 = 1.0 - ease(T_SPUTTER - 0.05, T_DRY + 0.25, t)
    freeze_k = ease(T_STIFF - 0.65, T_SOLID, t)

    # Punchy lighting hits on "sputtered" and "snapped"
    if T_SPUTTER - 0.08 <= t <= T_SPUTTER + 0.36:
        u = (t - (T_SPUTTER - 0.08)) / 0.44
        m.uniforms["flash"] = 0.44 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(HERO_POT[0], h(*HERO_POT) + 1.9, HERO_POT[1])
    elif T_SNAP - 0.1 <= t <= T_SNAP + 0.38:
        u = (t - (T_SNAP - 0.1)) / 0.48
        m.uniforms["flash"] = 0.34 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(0.4, h(0.4, 4.2) + 2.2, 4.2)
    else:
        m.uniforms["flash"] = 0.0

    # Hector's flanking rows (front 4 trees wear visible draped canvas blankets!)
    for ti, (tx, tz, sc) in enumerate(HECTOR_TREES):
        has_blanket = ti in (1, 2, 3, 4)
        citrus_tree(m, tx, tz, sc=sc, protected=False, blanket=has_blanket, freeze_k=freeze_k)

    smudge_pot(m, HERO_POT[0], HERO_POT[1], flame_pot1, t)
    smudge_pot(m, SECOND_POT[0], SECOND_POT[1], flame_pot2, t)

    # Sweeping visible frost wave rolling downhill right as "stiff... hillside snapped solid" plays!
    if T_STIFF - 0.6 <= t <= T_SOLID + 1.4:
        wave_u = ease(T_STIFF - 0.6, T_SOLID + 1.0, t)
        wave_z = -1.5 + wave_u * 13.5
        for wx in (-2.4, 0.0, 2.4):
            m.air.powder(V(wx, h(wx, wave_z) + 1.2, wave_z), 0.35 + 0.45 * wave_u, 2.1)

    # Sparkling mist shimmer rising gently around Milo's protected trees on opposite ridge
    for tx, tz, sc in MILO_TREES[::2]:
        m.air.powder(V(tx, h(tx, tz) + 2.4, tz), (t * 0.4 + tx * 0.13) % 0.95, 1.1)

    # 48 oranges: hang fresh -> frost over -> snap loose & double-bounce down the open slope!
    local_freeze = ease(T_STIFF - 0.4, T_SNAP + 0.1, t)
    for ox, oy, oz, rel, vx, vz, rad, phase in ORANGES:
        k_or = 81 if local_freeze > 0.45 else 80
        if t < rel:
            wob = 0.035 * sin(t * 10.0 + phase) * local_freeze
            m.ball(V(ox + wob, oy, oz), (rad, rad * 0.94, rad), k_or, 0, eye3, 10, 8)
        else:
            dt = t - rel
            px = ox + vx * dt
            pz = oz + vz * dt
            gy = h(px, pz) + rad
            free_y = oy - 4.9 * dt * dt
            if free_y >= gy:
                py = free_y
            else:
                bt = dt - (max(0.0, (oy - gy) / 4.9)) ** 0.5
                bounce = abs(sin(bt * 8.6)) * (0.64 * 0.56 ** min(3.0, bt * 1.4))
                py = gy + bounce
            R = rot(dt * 7.2 + phase) @ tilt(dt * 9.0)
            m.ball(V(px, py, pz), (rad, rad * 0.94, rad), 81, 0, R, 10, 8)

    # Hector planted firmly on flat bench, hands derived mathematically in his LOCAL body frame!
    hx, hz = HECTOR_POS
    hy = h(hx, hz)
    A = rot(HECTOR_YAW)
    hip = V(hx, hy + HECTOR_HIP_H, hz)
    hands = [hector_hand(hip, A, -1, t), hector_hand(hip, A, 1, t)] if t >= T_SPUTTER else None
    face = "surprised" if t >= T_SNAP - 0.15 else "squint" if t >= T_SPUTTER else "smile"
    panic = ease(T_SNAP - 0.15, T_SNAP + 0.35, t)
    hh, hH = pose(
        m,
        t,
        hector,
        V(hx, hy, hz),
        yaw=HECTOR_YAW,
        turn=turn(t, T_SPUTTER, T_MARBLES, -0.22, 0.24),
        nod=-0.16 * panic + 0.05 * sin(t * 2.4),
        hands=hands,
        expression=face,
        id="hector",
    )
    m.air.breath(hh, hH, t)

    if t >= T_SPUTTER - 0.2:
        m.air.snow(m.eye, t, count=560, span=18)


# Dense, banked NoCodeHack flight()-style camera splines through the open center corridor!
p_gy = h(*HERO_POT)
h_gy = h(*HECTOR_POS)

shots = [
    Shot(
        "pot",
        0.0,
        [
            (0.00, (-0.35, p_gy + 1.55, -2.55), (-0.45, p_gy + 1.42, 1.35), 56, -2),
            (0.85, (-0.85, p_gy + 1.42, -1.65), (-0.65, p_gy + 1.35, 1.35), 53, -3),
            (1.75, (-0.35, p_gy + 1.85, -1.25), (0.35, p_gy + 1.42, 1.45), 54, 1),
            (2.55, (-1.15, p_gy + 1.45, -1.05), (HERO_POT[0], p_gy + 1.38, HERO_POT[1]), 50, -3),
            (3.05, (-0.95, p_gy + 1.75, -1.35), (0.15, p_gy + 1.35, 2.40), 54, -2),
            (3.35, (-0.70, p_gy + 2.05, -1.70), (0.30, p_gy + 1.40, 2.80), 55, 0),
        ],
        light="dusk",
        shadow=((0.2, 2.5, 2.2), 20),
        sd=0.135,
    ),
    Shot(
        "freeze",
        3.05,
        [
            (2.85, (-0.75, p_gy + 2.05, -1.65), (0.20, p_gy + 1.35, 2.60), 55, -1),
            (3.55, (-0.45, p_gy + 2.35, -1.55), (0.10, h(0.1, 3.2) + 1.65, 3.20), 56, 2),
            (4.45, (0.55, h(0.55, -0.4) + 2.65, -0.40), (-0.15, h(-0.15, 3.2) + 1.75, 3.20), 58, 4),
            (T_STIFF, (0.85, h(0.85, 0.35) + 2.35, 0.35), (-1.45, h(-1.45, 2.4) + 1.85, 2.40), 58, 2),
            (T_BOARDS, (0.65, h(0.65, 0.95) + 2.55, 0.95), (1.35, h(1.35, 3.2) + 1.65, 3.20), 59, -3),
            (T_HILL, (-0.35, h(-0.35, 1.55) + 3.45, 1.55), (0.95, h_gy + 1.65, 6.80), 60, -5),
            (T_SNAP, (-0.65, h(-0.65, 2.15) + 3.10, 2.15), (1.35, h_gy + 1.75, 7.10), 57, -3),
            (T_SOLID, (-0.45, h(-0.45, 2.65) + 2.75, 2.65), (1.15, h_gy + 1.55, 7.15), 56, -1),
            (T_FROZEN, (-0.25, h(-0.25, 2.95) + 2.55, 2.95), (0.45, h(0.45, 6.6) + 1.35, 6.60), 57, 2),
            (T_ORANGES, (-0.30, h(-0.30, 3.45) + 2.10, 3.45), (0.55, h(0.55, 7.8) + 1.10, 7.80), 58, 4),
            (9.60, (-0.45, h(-0.45, 4.35) + 1.75, 4.35), (0.75, h(0.75, 8.6) + 0.95, 8.60), 58, 5),
            (T_MARBLES, (-0.60, h(-0.60, 5.45) + 1.55, 5.45), (0.85, h(0.85, 10.6) + 0.85, 10.60), 57, 3),
            (10.85, (-0.55, h(-0.55, 7.80) + 1.50, 7.80), (0.20, h(0.20, 15.0) + 1.10, 15.00), 56, 0),
            (T_WAIT, (-0.40, h(-0.40, 9.60) + 1.65, 9.60), (0.00, h(0.00, 28.0) + 2.55, 28.00), 54, 0),
            (12.10, (-0.35, h(-0.35, 10.20) + 1.72, 10.20), (0.00, h(0.00, 29.0) + 2.65, 29.00), 53, 0),
        ],
        light="night",
        shadow=((0.4, 2.2, 5.5), 26),
        fast=((T_ORANGES - 0.35, T_MARBLES + 0.65),),
        sd=0.135,
    ),
]

scene = Scene(
    length=12.10,
    fps=30,
    audio_start=AUDIO_START,
    shots=shots,
    world=world,
    animate=animate,
    cast=(hector,),
    shader=SHADER,
    music=1,
    cues=[
        (0.25, "wind"),
        (T_SPUTTER, "thump"),
        (T_SPUTTER + 0.08, "pass"),
        (T_STIFF, "crack"),
        (T_SNAP, "crack"),
        (T_SNAP + 0.05, "thump"),
        (T_ORANGES, "pass"),
        (T_DROP + 0.1, "click"),
        (T_DROP + 0.35, "click"),
        (T_MARBLES - 0.15, "click"),
        (T_MARBLES + 0.02, "click"),
        (T_MARBLES + 0.22, "click"),
        (T_WAIT, "chime"),
    ],
)
