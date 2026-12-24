"""The Farmer Who Froze His Own Oranges — Step 4 Hardest Shot (Beat 6: The Hillside Freeze).

Audio cut: 40.647 s ("Then") -> 52.747 s ("what?") = 12.10 s (363 frames @ 30 fps).
Every cue is locked to real ElevenLabs word timings in stories/ice-orchard/words.json.
"""

from math import cos, pi, sin
from pathlib import Path

import numpy as np

from engine.animation import gesture, turn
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

# Hector — rich rival farmer (crimson coat, dark boots, smug -> shocked!)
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


def ground_y(x, z):
    """Steep hillside sloping down to a valley dip (z=12..22), rising to Milo's opposite ridge (z=22..44)."""
    x = np.asarray(x, dtype=float)
    z = np.asarray(z, dtype=float)
    # Flat bench around Hector's planted feet at (1.55, 7.2) so soles sit level and zero-slip
    hector_slope = np.maximum(0.0, (13.0 - z) * 0.25)
    milo_ridge = np.maximum(0.0, (z - 21.0) * 0.29)
    ripple = 0.09 * np.sin(x * 0.24) * np.cos(z * 0.17)
    base = hector_slope + milo_ridge + ripple
    bench = np.exp(-((x - 1.55) ** 2 + (z - 7.2) ** 2) / 3.8)
    bench_h = (13.0 - 7.2) * 0.25
    return base * (1.0 - bench) + bench_h * bench


def h(x, z):
    return float(ground_y(x, z))


# Orchard layout: Hector's rows (front hillside, z = -3..5.5)
HECTOR_TREES = [
    (-3.8, -3.2, 1.08),
    (0.6, -2.6, 1.12),
    (3.9, -1.8, 1.05),
    (-3.4, 1.8, 1.02),
    (2.3, 1.9, 1.10),
    (5.2, 2.2, 0.96),
    (-2.6, 5.1, 1.06),
    (4.8, 5.2, 1.02),
]

# Milo's protected sparkling orchard across the valley (z = 26..36)
MILO_TREES = [
    (-6.0, 27.5, 1.12),
    (-2.2, 26.8, 1.18),
    (1.8, 27.2, 1.15),
    (5.8, 27.8, 1.10),
    (-4.5, 32.0, 1.25),
    (-0.4, 31.6, 1.28),
    (3.8, 32.2, 1.22),
    (7.6, 33.0, 1.18),
]

HERO_POT = (-0.85, 1.35)
SECOND_POT = (3.45, 0.35)
HECTOR_POS = (1.55, 7.2)

# Deterministic bouncing oranges starting on Hector's front branches
def _build_oranges():
    rng = np.random.default_rng(1962)
    items = []
    # Mix of hanging hero oranges across Hector's trees (30 oranges total)
    for ti, (tx, tz, sc) in enumerate(HECTOR_TREES):
        gy = h(tx, tz)
        count = 4 if ti < 6 else 3
        for j in range(count):
            ang = rng.uniform(-2.6, 2.6)
            rad = rng.uniform(0.65, 1.18) * sc
            oy = gy + rng.uniform(1.65, 2.75) * sc
            ox = tx + cos(ang) * rad
            oz = tz + sin(ang) * rad
            # Release right around "Frozen oranges dropped"
            rel = T_FROZEN + rng.uniform(0.0, 0.95)
            # Roll straight down Hector's +Z slope toward valley floor, curving gently around boots
            vx = rng.uniform(-0.42, 0.42)
            vz = rng.uniform(2.5, 4.6)
            items.append((ox, oy, oz, rel, vx, vz, rng.uniform(0.14, 0.21), rng.uniform(0, 6.28)))
    return items


ORANGES = _build_oranges()


def citrus_tree(m, tx, tz, sc=1.0, protected=False, blanket=False, freeze_k=0.0):
    gy = h(tx, tz)
    o = V(tx, gy, tz)
    # Gnarled trunk
    m.rod(o - V(0, 0.25, 0), o + V(0, 1.45 * sc, 0), 0.14 * sc, 22, 0, 10)
    # Lush citrus canopy puffs
    leaf_k = 87 if protected else 82
    puffs = [
        (V(0.0, 2.15 * sc, 0.0), (1.28 * sc, 1.02 * sc, 1.24 * sc)),
        (V(-0.62 * sc, 1.92 * sc, 0.35 * sc), (0.85 * sc, 0.72 * sc, 0.82 * sc)),
        (V(0.64 * sc, 1.96 * sc, -0.22 * sc), (0.88 * sc, 0.74 * sc, 0.85 * sc)),
        (V(0.12 * sc, 2.68 * sc, 0.18 * sc), (0.82 * sc, 0.66 * sc, 0.80 * sc)),
    ]
    for off, sz in puffs:
        m.ball(o + off, sz, leaf_k, 0, eye3, 14, 10)

    if protected:
        # Sparkling ice-armored oranges glowing across the valley on Milo's ridge
        rng = np.random.default_rng(int((tx + 50) * 100 + tz))
        for _ in range(7):
            a = rng.uniform(0, 2 * pi)
            r = rng.uniform(0.75, 1.18) * sc
            m.ball(
                o + V(cos(a) * r, rng.uniform(1.65, 2.55) * sc, sin(a) * r),
                (0.22 * sc, 0.22 * sc, 0.22 * sc),
                83,
                0,
                eye3,
                10,
                8,
            )
        # Tiny vertical brass sprinkler pole spraying beside Milo's tree
        sp = o + V(1.35 * sc, 0, 0.35 * sc)
        m.rod(sp, sp + V(0, 3.1 * sc, 0), 0.045, 48, 0, 6)
        m.ball(sp + V(0, 3.18 * sc, 0), (0.11, 0.07, 0.11), 48, 0, eye3, 8, 6)
    elif blanket:
        # Draped frost-stiffened canvas blanket slumped over top of tree crown
        drop = 0.0 + 0.16 * freeze_k
        m.shape(
            o + V(0, 1.48 * sc + drop, 0),
            [1.48 * sc, 1.38 * sc, 1.05 * sc, 0.36 * sc],
            [0.0, 0.45 * sc, 1.08 * sc, 1.42 * sc],
            84,
            0,
            roll(0.08 * sin(tx)),
            16,
        )
        # Hanging icicles along stiff blanket edge once freeze hits
        if freeze_k > 0.1:
            for k_ic in range(8):
                a = k_ic * 2 * pi / 8 + tx
                ic_len = (0.28 + 0.42 * freeze_k) * (0.7 + 0.3 * sin(k_ic * 2.1))
                frost(m, o + V(cos(a) * 1.32 * sc, 1.54 * sc + drop, sin(a) * 1.32 * sc), ic_len)


def smudge_pot(m, px, pz, flame_level, t):
    gy = h(px, pz)
    o = V(px, gy, pz)
    # Cast iron bowl + conical lid + tall flue chimney (classic California/Florida orchard smudge pot)
    m.shape(o, [0.46, 0.56, 0.52, 0.24], [0.0, 0.36, 0.58, 0.88], 85, 0, eye3, 18)
    m.shape(o + V(0, 0.82, 0), [0.22, 0.18, 0.18, 0.23], [0.0, 0.22, 0.86, 0.94], 85, 0, eye3, 16)
    # Warm glowing firebox vents ring around lower collar
    if flame_level > 0.04:
        for i in range(6):
            a = i * pi / 3
            m.ball(o + V(cos(a) * 0.48, 0.54, sin(a) * 0.48), (0.075, 0.055, 0.075), 86, 0, eye3, 8, 6)
        # Flickering flame tongue rising from flue stack
        flick = 0.88 + 0.18 * sin(t * 21.0 + px)
        fh = 0.82 * flame_level * flick
        fr = 0.21 * (0.45 + 0.55 * flame_level)
        m.shape(
            o + V(0, 1.72, 0),
            [fr, fr * 0.72, 0.02],
            [0.0, fh * 0.55, fh],
            86,
            0,
            roll(0.1 * sin(t * 14.0)),
            12,
        )
    # Smoke puff rises steadily while burning, thick gray cough on flameout
    if flame_level > 0.02:
        m.air.smoke(o + V(0, 1.85, 0), t, r=0.55 + 0.55 * flame_level)
    elif T_SPUTTER <= t <= T_DRY + 2.8:
        age = (t - T_SPUTTER) / 3.2
        m.air.powder(o + V(0, 1.82, 0), min(0.99, age), 1.35)


def world(m):
    xs = np.linspace(-38, 38, 70)
    zs = np.linspace(-22, 58, 78)
    terrain(m, xs, zs, ground_y)

    # Framing hillside pines behind ridges so silhouette feels alpine & expansive
    for i, (px, pz, ph) in enumerate([
        (-9.5, -5.5, 6.4), (-5.8, -7.2, 5.8), (8.8, -5.2, 6.6),
        (-11.0, 29.0, 7.2), (11.5, 31.0, 7.6), (0.0, 41.0, 8.2),
    ]):
        pine(m, V(px, h(px, pz), pz), ph, i)

    # Soft frost snowbanks framing Hector's slope & valley floor
    for bx, bz, sx, sy, sz in [
        (-4.8, 3.2, 2.2, 0.45, 1.6),
        (5.4, 7.6, 2.4, 0.48, 1.8),
        (-3.6, 12.6, 3.1, 0.52, 2.1),
        (4.2, 13.8, 2.9, 0.50, 2.0),
    ]:
        bank(m, V(bx, h(bx, bz) - 0.1, bz), (sx, sy, sz))

    # Wooden split-rail orchard fence edging the ridge on left
    for fi in range(6):
        fx = -4.6
        fz = -1.5 + fi * 2.1
        fy = h(fx, fz)
        m.rod(V(fx, fy - 0.1, fz), V(fx, fy + 1.05, fz), 0.065, 44, 0, 6)
        if fi < 5:
            nz = fz + 2.1
            ny = h(fx, nz)
            m.rod(V(fx, fy + 0.85, fz), V(fx, ny + 0.85, nz), 0.045, 44, 0, 6)
            m.rod(V(fx, fy + 0.44, fz), V(fx, ny + 0.44, nz), 0.045, 44, 0, 6)

    # Milo's warm orchard house & glowing lanterns on the opposite ridge!
    house(m, V(-1.2, h(-1.2, 37.8), 37.8), w=6.8, h=5.6, c=0.35, shop=False)
    for lx, lz in [(-3.8, 25.5), (0.2, 25.2), (4.2, 25.8), (-1.5, 30.2), (2.4, 30.6)]:
        ly = h(lx, lz)
        m.rod(V(lx, ly, lz), V(lx, ly + 2.4, lz), 0.055, 35, 0, 6)
        lantern(m, V(lx, ly + 2.45, lz))

    # Milo's sparkling ice-armored grove (static — always glowing across the valley!)
    for tx, tz, sc in MILO_TREES:
        citrus_tree(m, tx, tz, sc=sc, protected=True)


def animate(m, t):
    # Global freeze wave progression across Hector's slope
    flame_pot1 = 1.0 - ease(T_SPUTTER - 0.35, T_SPUTTER + 0.25, t)
    flame_pot2 = 1.0 - ease(T_SPUTTER - 0.05, T_DRY + 0.25, t)
    freeze_k = ease(T_STIFF - 0.6, T_SOLID, t)

    # Dramatic light hits: warm ember cough on "sputtered", icy snap on "snapped"
    if T_SPUTTER - 0.08 <= t <= T_SPUTTER + 0.36:
        u = (t - (T_SPUTTER - 0.08)) / 0.44
        m.uniforms["flash"] = 0.42 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(HERO_POT[0], h(*HERO_POT) + 1.85, HERO_POT[1])
    elif T_SNAP - 0.1 <= t <= T_SNAP + 0.35:
        u = (t - (T_SNAP - 0.1)) / 0.45
        m.uniforms["flash"] = 0.30 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(0.8, h(0.8, 3.0) + 2.2, 3.0)
    else:
        m.uniforms["flash"] = 0.0

    # Hector's orchard rows (front trees wear frost-stiffening blankets)
    for ti, (tx, tz, sc) in enumerate(HECTOR_TREES):
        has_blanket = ti in (1, 3, 4, 6)
        citrus_tree(m, tx, tz, sc=sc, protected=False, blanket=has_blanket, freeze_k=freeze_k)

    # Smudge pots (hero + secondary across ridge)
    smudge_pot(m, HERO_POT[0], HERO_POT[1], flame_pot1, t)
    smudge_pot(m, SECOND_POT[0], SECOND_POT[1], flame_pot2, t)

    # 30 citrus oranges: hang fresh -> frost over -> snap loose & bounce down slope like marbles!
    for ox, oy, oz, rel, vx, vz, rad, phase in ORANGES:
        local_freeze = ease(T_STIFF - 0.4, T_SNAP + 0.1, t)
        k_or = 81 if local_freeze > 0.45 else 80
        if t < rel:
            wob = 0.03 * sin(t * 9.0 + phase) * local_freeze
            m.ball(V(ox + wob, oy, oz), (rad, rad * 0.94, rad), k_or, 0, eye3, 10, 8)
        else:
            dt = t - rel
            px = ox + vx * dt
            pz = oz + vz * dt
            gy = h(px, pz) + rad
            # Crisp parabolic drop + realistic double bounce down the slope
            free_y = oy - 4.9 * dt * dt
            if free_y >= gy:
                py = free_y
            else:
                bt = dt - (max(0.0, (oy - gy) / 4.9)) ** 0.5
                bounce = abs(sin(bt * 8.2)) * (0.58 * 0.55 ** min(3.0, bt * 1.4))
                py = gy + bounce
            R = rot(dt * 6.5 + phase) @ tilt(dt * 8.5)
            m.ball(V(px, py, pz), (rad, rad * 0.94, rad), 81, 0, R, 10, 8)

    # Frost crystal burst on "snapped solid"
    if T_SNAP <= t <= T_SNAP + 1.2:
        m.air.powder(V(0.6, h(0.6, 3.2) + 1.8, 3.2), (t - T_SNAP) / 1.2, 2.4)

    # Hector stands firmly planted on the flat bench looking downhill/shocked at his orchard failing
    hx, hz = HECTOR_POS
    hy = h(hx, hz)
    face = (
        "surprised" if t >= T_SNAP - 0.15
        else "squint" if t >= T_SPUTTER
        else "smile"
    )
    react = gesture(t, T_SNAP - 0.1, T_WAIT + 0.5)
    l_hand = V(hx - 0.50, hy + 1.46 + 0.36 * react, hz - 0.30) if t >= T_SNAP - 0.2 else None
    r_hand = V(hx + 0.42, hy + 1.42 + 0.32 * react, hz - 0.38) if t >= T_SNAP - 0.2 else None
    hh, hH = pose(
        m,
        t,
        hector,
        V(hx, hy, hz),
        yaw=-2.45,
        turn=turn(t, T_SPUTTER, T_MARBLES, -0.25, 0.28),
        nod=-0.16 * react + 0.05 * sin(t * 2.4),
        hands=[l_hand, r_hand],
        expression=face,
        id="hector",
    )
    m.air.breath(hh, hH, t)

    # Fine drifting frost flakes once the freeze wave hits
    if t >= T_SPUTTER - 0.2:
        m.air.snow(m.eye, t, count=520, span=18)


# Two tightly linked shots so lighting snaps dramatically from warm amber dusk ("smudge pots")
# straight into deep blue freezing night ("sputtered") right on the exact word boundary.
p_gy = h(*HERO_POT)
h_gy = h(*HECTOR_POS)

shots = [
    Shot(
        "pot",
        0.0,
        [
            (0.0, (-2.1, p_gy + 1.32, -0.55), (HERO_POT[0], p_gy + 1.15, HERO_POT[1]), 52),
            (1.6, (-1.9, p_gy + 1.52, -0.45), (HERO_POT[0] + 0.2, p_gy + 1.32, HERO_POT[1] + 0.3), 51),
            (3.05, (-1.75, p_gy + 2.02, -0.95), (0.35, p_gy + 1.45, 2.2), 54, -2),
        ],
        light="dusk",
        shadow=((0.2, 2.5, 2.0), 18),
        sd=0.18,
    ),
    Shot(
        "freeze",
        3.05,
        [
            (3.05, (-2.2, p_gy + 2.25, -1.8), (0.4, p_gy + 1.4, 2.6), 54, -1),
            (T_STIFF, (3.2, h(3.2, -0.8) + 2.9, -0.8), (0.8, h(0.8, 2.6) + 1.7, 2.6), 56, 2),
            (T_SNAP, (-4.4, h(-4.4, 4.2) + 4.4, 4.2), (1.3, h_gy + 1.55, 6.8), 58, -1),
            (T_ORANGES, (0.2, h(0.2, 3.0) + 2.4, 3.0), (1.2, h_gy + 1.1, 8.2), 56),
            (T_MARBLES, (-0.8, h(-0.8, 7.6) + 1.55, 7.6), (0.7, h(0.7, 13.5) + 0.9, 13.5), 55, 2),
            (12.10, (-0.6, h(-0.6, 10.6) + 1.65, 10.6), (0.0, h(0.0, 29.0) + 2.6, 29.0), 54),
        ],
        light="night",
        shadow=((0.8, 2.2, 6.5), 26),
        fast=((T_ORANGES - 0.2, T_MARBLES + 0.5),),
        sd=0.22,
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
