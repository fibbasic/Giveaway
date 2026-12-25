"""Nagaoka 1961 — Shosetsu-paipu ("The Rice-Cracker Maker Who Deleted a 3-Meter Blizzard").

Full 60.0s, 1800-frame, 16-shot fast-paced 3rd-person action short built on the
100% untouched NoCodeHack animation-engine.

5 distinct interconnected zones so the screen NEVER stays stuck in one location:
  Zone A (x=0, z=0..32)    : Imai's bakery street, buried brass nozzles, valve post, cracker cart
  Zone B (x=0, z=34..86)   : Rival's market street, shoveling crew, charging/stuck snowplow, 3m drifts
  Zone C (x=-36, z=14)     : Warm bubbling groundwater seep alley
  Zone D (x=36, z=14)      : Underground cutaway pipe trench & glowing water risers
  Zone E (x=-36, z=62)     : Giant lukewarm faucet vs frozen sink ice block analogy stage
"""

import json
from math import atan2, cos, pi, sin, sqrt
from pathlib import Path

import numpy as np

from engine.camera import Shot
from engine.characters import CharacterSpec, mitten, outfit, pose
from engine.characters.presets import _STYLES
from engine.core import (
    V,
    align,
    ease,
    eye3,
    lerp,
    normals,
    roll,
    rot,
    tilt,
    unit,
    up,
)
from engine.effects import chunks, slab
from engine.environments import bank, house, lantern, pine
from engine.scene import Scene

LENGTH = 60.0
FPS = 30
HERE = Path(__file__).parent
SHADER = (HERE / "pipes.glsl").read_text(encoding="utf-8")

# Load optional ElevenLabs word timings for Fredoka Bold captions if present.
WORDS_PATH = HERE / "words.json"
WORDS = ()
if WORDS_PATH.exists():
    try:
        _loaded = json.loads(WORDS_PATH.read_text(encoding="utf-8"))
        if isinstance(_loaded, list):
            WORDS = tuple(_loaded)
    except Exception:
        WORDS = ()


# --- Exact Character Rig Constants from engine/characters/__init__.py lines 194-195, 448 ---
def rig_constants(spec):
    who = _STYLES.index(spec.style)
    leg_len = {4: 1.184, 5: 1.59, 6: 1.48}.get(who, 1.36)
    torso_w = {4: 0.50, 5: 0.31, 7: 0.417}.get(who, 0.36)
    sh_x = min(0.39, torso_w * 0.92)
    return who, leg_len, torso_w, sh_x


# High-contrast cast palette popping against snowy blue, dusk amber & rust-orange asphalt
imai = CharacterSpec(
    "Imai",
    style="swept",
    skin="#ffe2c2",
    body="#d94826",
    clothes="#fff0c8",
    hair="#2a1922",
    cheek="#ef8274",
    eyes="#160f22",
    mouth="#281420",
    ratio=1.06,
    band=(1.02, 1.10),
    expression="determined",
)

rival = CharacterSpec(
    "Rival",
    style="mayor",
    skin="#f5dac0",
    body="#273258",
    clothes="#ffeec6",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="neutral",
)

worker1 = CharacterSpec(
    "Worker1",
    style="baker",
    skin="#fde0c4",
    body="#236f6e",
    clothes="#fff2d2",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="determined",
)

worker2 = CharacterSpec(
    "Worker2",
    style="driver",
    skin="#f7d6b8",
    body="#7d4a26",
    clothes="#f8e3b2",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="determined",
)

townie = CharacterSpec(
    "Townie",
    style="guest",
    skin="#ffe5c8",
    body="#6d3a70",
    clothes="#fff0cc",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="neutral",
)

CAST = (imai, rival, worker1, worker2, townie)

# --- Key Spatial Coordinates (Single Source of Truth for world, animate, cameras & math checks!) ---
NOZZLE_ZS = [3.0, 6.0, 9.0, 12.0, 15.0, 18.0, 21.0, 24.0, 27.0, 30.0]
VALVE_POS = V(-3.15, 0.0, 19.0)
VALVE_WHEEL_CTR = V(-3.15, 1.85, 19.0)

SEEP_POS = V(-36.0, 0.0, 14.0)
TRENCH_CTR = V(36.0, 0.0, 14.0)
SINK_POS = V(-36.0, 0.0, 62.0)

SIGN_POS = V(9.2, 4.9, 43.0)

# Houses: ALL placed strictly outside |x| >= 6.4 (Zone A) and |x| >= 7.7 (Zone B)
# format: (name, x, y, z, w, h, shop, c)
HOUSES = [
    ("imai_shop", -10.8, 0.0, 10.0, 8.0, 7.0, True, 0.55),
    ("zone_a_east1", 10.8, 0.0, 8.0, 7.8, 6.6, False, 0.35),
    ("zone_a_east2", 10.8, 0.0, 22.0, 7.6, 6.5, False, 0.72),
    ("zone_a_west2", -10.8, 0.0, 25.0, 7.6, 6.4, False, 0.42),
    ("zone_b_west1", -12.4, 0.0, 48.0, 8.2, 7.0, False, 0.25),
    ("zone_b_east1", 12.4, 0.0, 50.0, 8.4, 7.2, False, 0.68),
    ("zone_b_west2", -12.4, 0.0, 68.0, 8.0, 6.8, False, 0.50),
    ("zone_b_east2", 12.4, 0.0, 70.0, 8.2, 7.0, False, 0.30),
]

# Outer pine trees (kept well clear of EVERY street & camera sightline!)
TREES = [
    (-19.0, 2.0, 7.2),
    (-19.5, 19.0, 6.8),
    (-19.0, 34.0, 7.5),
    (19.0, 1.0, 7.0),
    (19.5, 15.0, 7.4),
    (19.0, 32.0, 6.9),
    (-20.5, 42.0, 7.8),
    (-21.0, 58.0, 8.2),
    (-20.5, 78.0, 8.0),
    (20.5, 42.0, 7.6),
    (21.0, 60.0, 8.4),
    (20.5, 79.0, 8.1),
    # Zone C backdrop pines (behind retaining wall x=-41.5)
    (-45.5, 7.0, 7.4),
    (-46.5, 21.0, 7.9),
    (-44.0, 14.0, 8.5),
    # Zone D backdrop pines (far behind trench wall x=39.6)
    (46.5, 6.0, 7.2),
    (47.0, 22.0, 7.6),
    # Zone E backdrop pines (behind giant faucet)
    (-45.5, 56.0, 7.4),
    (-46.0, 68.0, 7.8),
]


def ground_y(x, z):
    """Flat town pads across Zones A-E so physics/feet are exact; smooth rolling hills beyond."""
    x = np.asarray(x, dtype=float)
    z = np.asarray(z, dtype=float)
    edge_x = np.clip((np.abs(x) - 52.0) / 18.0, 0.0, 1.0)
    edge_z1 = np.clip((-18.0 - z) / 16.0, 0.0, 1.0)
    edge_z2 = np.clip((z - 96.0) / 18.0, 0.0, 1.0)
    edge = np.maximum(edge_x, np.maximum(edge_z1, edge_z2))
    s = edge * edge * (3.0 - 2.0 * edge)
    return s * (12.0 + 3.0 * np.sin(x * 0.07) + 2.5 * np.cos(z * 0.06))


def gy(x, z):
    return float(ground_y(x, z))


# --- Time-Driven World State Uniforms (syncs shader + 3D props cleanly!) ---
def world_state(t):
    """Return dict of shader uniforms + dynamic quantities for any scene time t."""
    # Storm snowpack climbs in dusk stakes, slams to 1.0 in 1963 blizzard, persists in Zone B
    storm_lvl = (
        0.38
        + 0.32 * ease(6.8, 10.4, t)
        + 0.30 * ease(25.8, 29.2, t)
    )
    # Melt is partial under Imai's garden hose early, then erupts cleanly 0 -> 1 during Shot 13!
    hose_melt = 0.28 * ease(0.0, 1.5, t) * (1.0 - ease(6.8, 8.2, t))
    erupt_melt = ease(45.2, 48.8, t)
    melt = float(np.clip(max(hose_melt, erupt_melt), 0.0, 1.0))
    # Iron-oxide rust orange emerges brightly right after eruption!
    rust = float(np.clip(ease(47.2, 50.2, t), 0.0, 1.0))
    seep = float(np.clip(0.85 + 0.15 * sin(t * 4.5), 0.0, 1.0))
    nozzle_pulse = float(np.clip(ease(44.6, 45.6, t) * (0.78 + 0.22 * sin(t * 14.0)), 0.0, 1.0))
    sink_melt = float(np.clip(ease(53.5, 56.5, t), 0.0, 1.0))
    return dict(
        melt=melt,
        stormLevel=float(np.clip(storm_lvl, 0.0, 1.0)),
        rust=rust,
        seep=seep,
        nozzlePulse=nozzle_pulse,
        sinkMelt=sink_melt,
    )


def plow_z(t):
    """Plow charges heroically in Shot 7 (21.8..25.8s), then stalls nose-deep at z=64.0 in Shot 8-9."""
    if t < 21.8:
        return 42.0
    if t < 25.8:
        u = ease(21.8, 25.8, t)
        return lerp(42.0, 62.5, u)
    if t < 28.5:
        return lerp(62.5, 64.2, ease(25.8, 28.5, t))
    return 64.2


def imai_state(t):
    """Deterministic position & yaw of Imai across ALL shots where he appears."""
    # Shot 1: sprints down Zone A center-right dragging garden hose
    if t < 3.6:
        u = ease(0.0, 3.6, t)
        return V(1.1 + 0.22 * sin(t * 2.2), 0.0, lerp(3.2, 13.8, u)), 0.14 * sin(t * 2.5), "run"
    # Shot 2: pushes golden rice-cracker cart out past bakery street
    if t < 6.8:
        u = ease(3.6, 6.8, t)
        return V(-0.9, 0.0, lerp(11.8, 19.6, u)), 0.0, "push"
    # Shot 3: Zone B only (Imai resting out of frame)
    if t < 10.4:
        return V(-1.2, 0.0, 15.0), 0.4, "work"
    # Shot 4-5: kneeling/working by nozzle along Zone A right side, ignoring Rival's mocking!
    if t < 17.6:
        return V(1.45, 0.0, 15.0), -1.35, "work"
    # Shot 10: Zone C warm seep alley — jogs in toward crack, then inspects bubbling water!
    if 32.8 <= t < 37.2:
        u = ease(33.0, 34.4, t)
        px = lerp(-31.2, -33.6, u)
        pz = lerp(11.0, 13.4, u)
        return V(px, 0.0, pz), atan2(-36.0 - px, 14.0 - pz), "inspect"
    # Shot 12: Zone A brass valve post — wrenches spinning valve wheel!
    if 41.3 <= t < 45.0:
        return V(-2.22, 0.0, 19.0), -pi / 2.0, "valve"
    # Shot 13: sprints triumphantly beside erupting geyser nozzles pumping fist!
    if 44.8 <= t < 49.4:
        u = ease(44.8, 49.2, t)
        return V(2.45, 0.0, lerp(6.0, 26.5, u)), 0.05, "sprint"
    # Shot 14: strides along the newly cleared rusty-orange road inspecting nozzles
    if 49.2 <= t < 53.6:
        u = ease(49.2, 53.5, t)
        return V(1.9, 0.0, lerp(10.0, 24.5, u)), -0.18, "push"
    # Shot 16: callback — rolls warm rice-cracker cart right past buried Rival at z=34.5!
    if t >= 56.3:
        u = ease(56.5, 60.0, t)
        return V(-1.45, 0.0, lerp(25.8, 30.8, u)), 0.24, "push"
    return V(1.2, 0.0, 16.0), 0.0, "work"


# --- Safe Local-Body-Frame Hand Helper (STRICT same-side, reach <= 0.82u!) ---
def safe_hand(hip, B, spec, side, lx, ly, lz, max_len=0.82):
    _, _, _, sh_x = rig_constants(spec)
    sh = V(sh_x * side, 0.872, 0.034)
    sx = max(0.06, abs(lx)) * side if lx * side < 0 else lx
    tgt = V(sx, ly, lz)
    d = tgt - sh
    dist = float(np.linalg.norm(d))
    if dist > max_len:
        tgt = sh + d * (max_len / dist)
    return hip + B @ tgt


# --- World Geometry Builder ---
def world_mesh(m):
    rng = np.random.default_rng(1961)
    r = rng.uniform

    # 1. Distant snowy alpine mountain ring for dramatic horizon depth
    for j in range(36):
        a = j * 2.399
        dist = r(178, 255) + 32 * max(0, cos(a))
        R = rot(a)
        o = V(0, -16, 40) + R[:, 2] * dist
        ang = np.linspace(0, 2 * pi, 65)
        u = np.linspace(0, 1, 22)[:, None]
        hh = dist * r(0.26, 0.52)
        rad = r(36, 82)
        folds = 1 + 0.11 * np.cos(6 * ang) + 0.08 * np.sin(11 * ang + j)
        dr = rad * ((1 - u) ** 1.12 * folds)
        dr[:, -1] = dr[:, 0]
        q = np.stack((dr * np.sin(ang), u * hh + 0 * dr, dr * np.cos(ang)), 2)
        m.add(q @ R.T + o, 21, r(0.3, 0.7), uv=q)

    # 2. High-res terrain covering ALL 5 zones cleanly (x in [-64, 64], z in [-16, 102])
    x = np.r_[
        np.linspace(-64, -22, 26, endpoint=False),
        np.linspace(-22, 22, 56, endpoint=False),
        np.linspace(22, 64, 26),
    ]
    z = np.r_[
        np.linspace(-16, 0, 10, endpoint=False),
        np.linspace(0, 88, 96, endpoint=False),
        np.linspace(88, 102, 10),
    ]
    xx, zz = np.meshgrid(x, z)
    q = np.stack((xx, ground_y(xx, zz), zz), 2)
    m.add(q, 20, n=-normals(q, False))

    # 3. Zone A & Zone B houses (strictly clear of streets!)
    for _, hx, hy, hz, hw, hh, is_shop, hc in HOUSES:
        house(m, V(hx, hy, hz), w=hw, h=hh, c=hc, shop=is_shop)

    # Street lanterns flanking Zone A & B sidewalks
    for lz in [3.5, 13.5, 23.5, 31.0]:
        for side in (-1, 1):
            lx = side * 4.85
            m.rod(V(lx, 0.0, lz), V(lx, 3.6, lz), 0.09, 35)
            lantern(m, V(lx, 3.75, lz))
    for lz in [42.0, 56.0, 72.0]:
        for side in (-1, 1):
            lx = side * 5.95
            m.rod(V(lx, 0.0, lz), V(lx, 3.9, lz), 0.09, 35)
            lantern(m, V(lx, 4.05, lz))

    # Bold crimson sign in Zone B (k=50 faces along X!)
    m.box(SIGN_POS, (4.8, 1.35, 0.25), 50)
    for dx in (-1.8, 1.8):
        m.rod(V(SIGN_POS[0] + dx, 0.0, SIGN_POS[2]), V(SIGN_POS[0] + dx, 4.3, SIGN_POS[2]), 0.14, 44)

    # Zone A buried brass road nozzles (10 evenly spaced down center of street!)
    for nz in NOZZLE_ZS:
        m.shape(V(0.0, 0.02, nz), [0.34, 0.30, 0.16, 0.12], [0.0, 0.08, 0.16, 0.24], 48, n=14)
        m.ball(V(0.0, 0.22, nz), (0.11, 0.05, 0.11), 49, n=10, m=6)

    # Zone A Brass Valve Post
    m.rod(VALVE_POS, VALVE_WHEEL_CTR, 0.16, 48, n=12)
    m.box(VALVE_POS + V(0.0, 0.18, 0.0), (0.68, 0.36, 0.68), 38)
    # Feed pipe running horizontally from valve post toward street center
    m.rod(V(-3.15, 0.45, 19.0), V(0.0, 0.45, 19.0), 0.14, 48, n=12)

    # Zone A bakery outdoor rice-cracker display table (west sidewalk, clear of street)
    m.box(V(-5.25, 0.88, 14.5), (1.3, 0.14, 2.4), 44)
    for dz in (-0.95, 0.95):
        m.rod(V(-5.25, 0.0, 14.5 + dz), V(-5.25, 0.85, 14.5 + dz), 0.08, 44)
    for j in range(4):
        m.box(V(-5.25, 1.08, 13.7 + j * 0.52), (0.72, 0.26, 0.40), 58, j % 2)

    # Zone B towering storm snowbank walls flanking street + end barricade behind stuck plow
    bank(m, V(0.0, 1.4, 70.2), (6.5, 2.8, 3.6))
    bank(m, V(-6.8, 1.0, 56.0), (2.6, 2.0, 8.0))
    bank(m, V(6.8, 1.1, 58.0), (2.6, 2.2, 8.5))
    # Callback snowbank right behind z=34.5 where Rival gets buried!
    bank(m, V(2.4, 0.85, 34.8), (3.4, 1.65, 2.6))

    # --- Zone C: Warm Groundwater Seep Alley (x=-36, z=14) ---
    # Stone retaining wall behind (-X) leaving viewer side (+X/+Z) WIDE open!
    m.box(V(-41.5, 2.6, 14.0), (1.6, 5.2, 16.0), 38)
    m.box(V(-36.0, 1.8, 6.8), (11.0, 3.6, 1.4), 38)
    for j in range(5):
        m.box(V(-40.5, 0.65, 9.2 + j * 2.4), (0.85, 1.3, 1.9), 25)
    # Natural stone crack rim around bubbling puddle
    for j in range(8):
        ang = j * (2 * pi / 8)
        m.box(
            SEEP_POS + V(2.2 * cos(ang), 0.14, 2.2 * sin(ang)),
            (0.95, 0.28, 0.65),
            25,
            R=rot(ang),
        )
    # Flanking snowbanks around Zone C edges (away from camera sightline!)
    bank(m, V(-39.5, 0.8, 21.0), (2.5, 1.3, 2.2))
    bank(m, V(-31.8, 0.6, 19.8), (2.2, 1.0, 1.8))

    # --- Zone D: Underground Pipe Cutaway Trench (x=36, z=14) ---
    # Open on -X viewer side so camera looks straight into the cross-section!
    m.box(V(39.4, 1.5, 14.0), (1.4, 3.8, 21.0), 38)
    # Earth cross-section end caps
    for dz in (-10.2, 10.2):
        m.box(V(36.2, 1.35, 14.0 + dz), (6.0, 3.1, 0.9), 44)
    # Overhead roadway snow deck slab hovering cleanly above buried pipe!
    m.box(V(36.2, 2.65, 14.0), (5.2, 0.48, 19.6), 24)
    # Main horizontal brass pipe (thick & unmistakable!)
    m.rod(V(35.8, 0.95, 4.4), V(35.8, 0.95, 23.6), 0.48, 48, n=20)
    # Transparent cyan water-cutaway strip right along front (-X) face of brass pipe
    m.box(V(35.34, 0.95, 14.0), (0.14, 0.44, 18.8), 49)
    # 3 vertical riser pipes shooting straight up through snow deck to miniature road nozzles!
    for rz in [8.5, 14.0, 19.5]:
        m.rod(V(35.8, 0.95, rz), V(35.8, 3.05, rz), 0.24, 48, n=16)
        m.shape(V(35.8, 2.92, rz), [0.36, 0.28, 0.16], [0.0, 0.16, 0.30], 48, n=12)

    # --- Zone E: Giant Faucet / Frozen Sink Analogy Stage (x=-36, z=62) ---
    # Cream sink basin rim sitting cleanly on ground
    m.box(V(-36.0, 0.24, 62.0), (6.2, 0.48, 5.2), 31)
    for sx in (-2.9, 2.9):
        m.box(V(-36.0 + sx, 0.85, 62.0), (0.45, 1.0, 5.2), 31)
    for sz in (-2.4, 2.4):
        m.box(V(-36.0, 0.85, 62.0 + sz), (6.2, 1.0, 0.45), 31)
    # Towering curved gleaming brass faucet curving from left (-X) straight over sink center!
    m.rod(V(-39.4, 0.4, 62.0), V(-39.4, 5.4, 62.0), 0.44, 48, n=18)
    m.rod(V(-39.4, 5.3, 62.0), V(-36.0, 5.3, 62.0), 0.42, 48, n=18)
    m.rod(V(-36.0, 5.3, 62.0), V(-36.0, 4.45, 62.0), 0.36, 48, n=18)
    # Oversized faucet cross handle
    m.box(V(-39.4, 5.95, 62.0), (1.8, 0.24, 0.26), 50)
    m.box(V(-39.4, 5.95, 62.0), (0.26, 0.24, 1.8), 50)
    # Sign backdrop plaque behind sink (optional color accent)
    m.box(V(-36.0, 3.2, 66.2), (6.8, 5.4, 0.45), 35)

    # Outer pine trees
    for tx, tz, th in TREES:
        pine(m, V(tx, gy(tx, tz) - 0.1, tz), th, phase=tx * 0.3 + tz * 0.2)


# --- Custom Props & Dynamic Animated Elements ---
def draw_cracker_cart(m, pos, yaw, t):
    """Wooden bakery handcart stacked with golden Nagaoka rice-cracker boxes."""
    A = rot(yaw)
    # Bed
    m.box(pos + A @ V(0.0, 0.82, 0.0), (1.35, 0.16, 1.95), 44, R=A)
    # Side rails
    for side in (-0.64, 0.64):
        m.box(pos + A @ V(side, 1.12, 0.0), (0.09, 0.46, 1.92), 44, R=A)
    # Handlebar facing -Z toward pusher
    m.rod(pos + A @ V(-0.58, 0.86, -0.96), pos + A @ V(-0.58, 1.18, -1.55), 0.06, 44)
    m.rod(pos + A @ V(0.58, 0.86, -0.96), pos + A @ V(0.58, 1.18, -1.55), 0.06, 44)
    m.rod(pos + A @ V(-0.58, 1.18, -1.55), pos + A @ V(0.58, 1.18, -1.55), 0.07, 48)
    # Wheels spinning cleanly with distance
    w_spin = rot(0.0) @ tilt(t * 5.0)
    for side in (-0.72, 0.72):
        wc = pos + A @ V(side, 0.45, 0.0)
        m.ball(wc, (0.12, 0.45, 0.45), 35, R=A @ w_spin, n=14, m=10)
        m.ball(wc, (0.15, 0.16, 0.16), 48, R=A, n=10, m=8)
    # Stacked warm golden rice-cracker tins (k=58 warm orange/teal + k=48 gold crackers!)
    for row_z in (-0.42, 0.36):
        m.box(pos + A @ V(-0.24, 1.18, row_z), (0.52, 0.56, 0.62), 58, 0, R=A)
        m.box(pos + A @ V(0.28, 1.10, row_z), (0.48, 0.40, 0.58), 48, 0, R=A)
    m.box(pos + A @ V(0.02, 1.54, 0.0), (0.76, 0.36, 0.82), 58, 2, R=A)


def draw_snowplow(m, z_pos, t, stuck=False):
    """Bold 3D red/yellow municipal snowplow truck with angled steel V-blade."""
    tilt_nose = 0.24 if stuck else 0.03 * sin(t * 14.0)
    o = V(0.0, 0.0, z_pos)
    R = tilt(tilt_nose)
    # Chassis & cab
    m.box(o + R @ V(0.0, 1.35, 0.0), (2.75, 1.15, 5.2), 32, R=R)
    m.box(o + R @ V(0.0, 2.55, 0.45), (2.55, 1.45, 2.35), 48, R=R)
    # Windshield glowing amber
    m.box(o + R @ V(0.0, 2.68, 1.66), (2.15, 0.86, 0.12), 46, R=R)
    # Flashing beacon light on cab roof
    m.ball(o + R @ V(0.0, 3.55, 0.55), 0.28 + 0.05 * sin(t * 22.0), 52, 1 if int(t * 6) % 2 == 0 else 0)
    # Heavy rear tires
    for sx in (-1.42, 1.42):
        for sz in (-1.55, 1.35):
            wc = o + R @ V(sx, 0.68, sz)
            m.ball(wc, (0.34, 0.68, 0.68), 35, R=R, n=14, m=10)
    # Wide angled steel plow blade on front (+Z)
    blade_R = R @ rot(0.18)
    m.box(o + R @ V(0.0, 0.92, 3.18), (4.45, 1.45, 0.34), 70, R=blade_R)
    m.box(o + R @ V(0.0, 1.62, 3.05), (4.55, 0.28, 0.46), 50, R=blade_R)
    # Plow push struts
    for sx in (-0.85, 0.85):
        m.rod(o + R @ V(sx, 1.0, 2.15), o + R @ V(sx * 1.3, 0.85, 3.1), 0.16, 35)


def draw_valve_wheel(m, angle):
    """Spinning brass spoked valve wheel at VALVE_WHEEL_CTR (axis along +X)."""
    R = roll(angle)
    for j in range(12):
        a0 = j * (2 * pi / 12)
        a1 = (j + 1) * (2 * pi / 12)
        p0 = VALVE_WHEEL_CTR + R @ V(0.0, 0.68 * cos(a0), 0.68 * sin(a0))
        p1 = VALVE_WHEEL_CTR + R @ V(0.0, 0.68 * cos(a1), 0.68 * sin(a1))
        m.rod(p0, p1, 0.085, 50, n=8)
    for j in range(4):
        a0 = j * (pi / 2)
        p0 = VALVE_WHEEL_CTR + R @ V(0.0, -0.68 * cos(a0), -0.68 * sin(a0))
        p1 = VALVE_WHEEL_CTR + R @ V(0.0, 0.68 * cos(a0), 0.68 * sin(a0))
        m.rod(p0, p1, 0.06, 48, n=8)
    m.ball(VALVE_WHEEL_CTR, 0.16, 48)


def draw_hose_spray(m, hand_r, target_pt, t, fx):
    """Visible curved rubber hose + pressurized glistening water jet arc melting snow."""
    # Hose curve trailing from shop hydrant (-4.2, 0.4, 8.0) straight to Imai's right hand
    p0 = V(-4.2, 0.4, 6.0)
    for i in range(12):
        u0, u1 = i / 12.0, (i + 1) / 12.0
        a = lerp(p0, hand_r, u0) + V(0.0, -0.35 * sin(u0 * pi) + 0.12 * sin(t * 9 + i), 0.0)
        b = lerp(p0, hand_r, u1) + V(0.0, -0.35 * sin(u1 * pi) + 0.12 * sin(t * 9 + i + 1), 0.0)
        a[1] = max(0.08, a[1])
        b[1] = max(0.08, b[1])
        m.rod(a, b, 0.075, 35, n=8)
    # Glistening spray stream arc from hand to wet street patch
    for i in range(10):
        u = i / 9.0
        pt = lerp(hand_r, target_pt, u)
        pt[1] += 1.45 * u * (1.0 - u)
        m.ball(pt, 0.09 + 0.07 * u, 49, n=8, m=6)
        if i % 2 == 0:
            fx.emit(pt + V(0.0, 0.08, 0.0), 0.18 + 0.25 * u, 0.55, 2, (t * 2 + u) % 1.0)


def draw_nozzle_geysers(m, t, fx, active_amt):
    """HeroShot 13: ALL 10 buried road nozzles erupt with high-arc glowing warm water & steam!"""
    if active_amt <= 0.01:
        return
    for idx, nz in enumerate(NOZZLE_ZS):
        # Slight wave stagger shooting down the street!
        wave = ease(44.8 + idx * 0.14, 45.4 + idx * 0.14, t)
        amt = active_amt * wave
        if amt <= 0.02:
            continue
        base = V(0.0, 0.26, nz)
        peak_h = (2.6 + 0.65 * sin(t * 11.0 + idx * 1.1)) * amt
        # Twin angled warm-water fan jets fanning +/-X across the full road!
        for side in (-1, 1):
            for k in range(5):
                u = (k + 1) / 5.0
                px = side * (u * 3.1 * amt)
                py = 0.26 + 4.0 * peak_h * u * (1.0 - u * 0.85)
                pz = nz + 0.18 * sin(t * 8.0 + idx + k)
                m.ball(V(px, py, pz), 0.14 + 0.12 * u, 49, n=8, m=6)
            # Crisp steam burst fanning from nozzle tip!
            if idx % 2 == 0 or t < 49.5:
                fx.emit(base + V(side * 1.2 * amt, 0.9 * amt, 0.0), 0.55 * amt, 0.44 * amt, 2, (t + idx * 0.17) % 1.0)


def draw_shovel_arcs(m, t, fx):
    """Zone B Shot 6: two workers physically hurl parabolic white snow chunks onto the growing drift!"""
    for idx, (ox, oz, yaw, phase) in enumerate([(-2.2, 49.0, 1.35, 0.0), (2.2, 51.0, -1.35, 0.5)]):
        cyc = (t * 0.95 + phase) % 1.0
        # Shovel flies arc between cyc=0.45..0.95
        if 0.42 <= cyc <= 0.96:
            u = (cyc - 0.42) / 0.54
            start = V(ox + sin(yaw) * 0.9, 1.15, oz + cos(yaw) * 0.9)
            end = V(ox + sin(yaw) * 4.4, 2.2, oz + cos(yaw) * 4.4)
            p = lerp(start, end, u)
            p[1] += 3.2 * 4.0 * u * (1.0 - u)
            m.ball(p, (0.42, 0.34, 0.38), 24, n=10, m=8)
            fx.emit(p, 0.55, 0.52, 1, (u + idx * 0.3) % 1.0)


def draw_pipe_water_beads(m, t, fx):
    """Zone D Shot 11: glowing warm cyan 12-14°C groundwater beads racing continuously through cutaway pipe!"""
    for i in range(18):
        u = (i / 18.0 + t * 0.36) % 1.0
        bz = 4.6 + u * 18.6
        m.ball(V(35.12, 0.95 + 0.06 * sin(t * 9.0 + i), bz), 0.24, 49, n=10, m=8)
    # Beads shooting vertically up each of the 3 risers!
    for r_idx, rz in enumerate([8.5, 14.0, 19.5]):
        for j in range(5):
            u = (j / 5.0 + t * 0.85 + r_idx * 0.2) % 1.0
            ry = 1.15 + u * 2.15
            m.ball(V(35.42, ry, rz), 0.16, 49, n=8, m=6)
        # Mini spray fanning atop cutaway snow slab!
        for side in (-1, 1):
            p = V(35.8 + side * 0.85, 3.65 + 0.3 * sin(t * 8.0 + r_idx), rz)
            m.ball(p, 0.18, 49, n=8, m=6)
            fx.emit(p, 0.38, 0.48, 2, (t + r_idx * 0.3) % 1.0)


def draw_sink_analogy(m, t, fx):
    """Zone E Shot 15: giant lukewarm faucet stream cracking & shrinking a giant ice block!"""
    sm = world_state(t)["sinkMelt"]
    # Thick glowing lukewarm water column streaming down from faucet spout to ice block
    spout = V(-36.0, 4.45, 62.0)
    m.rod(spout, V(-36.0, 0.55, 62.0), 0.34 + 0.06 * sin(t * 18.0), 49, n=16)
    # Giant ice block splitting into two sliding halves as sm goes 0 -> 1
    split = ease(0.28, 1.0, sm) * 1.15
    scale_y = 1.0 - 0.34 * sm
    for side in (-1, 1):
        ice_p = V(-36.0 + side * (0.68 + split), 0.55 + 0.95 * scale_y, 62.0)
        ice_R = roll(-side * 0.38 * split) @ tilt(0.14 * split * side)
        m.box(ice_p, (1.35, 1.9 * scale_y, 1.75), 60, R=ice_R)
    # Flying ice chunks popping off on crack
    if sm > 0.25:
        age = max(0.0, sm - 0.25)
        for i in range(6):
            ang = i * (2 * pi / 6) + 0.3
            cp = V(-36.0 + cos(ang) * (0.9 + age * 2.8), 1.6 + 2.4 * age - 3.6 * age * age, 62.0 + sin(ang) * (0.9 + age * 2.4))
            if cp[1] > 0.5:
                slab(m, i % len(chunks()), cp, V(0.32, 0.22, 0.30), rot(age * 5 + i) @ tilt(age * 6))
    # Steam billowing off warm water hitting frozen ice
    fx.smoke(V(-36.0, 2.2, 62.0), t, r=1.45)


# --- Character Drawing Functions (100% 3rd-Person Action, Local-Body-Frame Hands!) ---
def draw_imai(m, t, fx):
    pos, yaw, mode = imai_state(t)
    _, leg_len, _, _ = rig_constants(imai)
    A = rot(yaw)
    if mode in ("run", "sprint"):
        freq = 4.6 if mode == "sprint" else 3.8
        swing = sin(t * freq * pi)
        bob = 0.14 * (swing ** 2)
        lean = 0.24 if mode == "sprint" else 0.16
        B = A @ roll(0.06 * swing) @ tilt(lean)
        hip = pos + A @ V(0.0, leg_len + bob, 0.0)
        head = hip + B @ V(0.0, 1.49, 0.082)
        # Look forward/down at road nozzle action, NOT at camera!
        H = A @ rot(0.18 if mode == "sprint" else -0.10) @ tilt(0.10)
        outfit(m, hip, B, head, H, imai, "determined" if mode == "run" else "smile")
        # Animated running legs
        for d in (-1, 1):
            cyc = ((t * freq + (0.0 if d == -1 else 1.0)) % 2.0) / 2.0
            fz = lerp(-0.55, 0.55, 0.5 + 0.5 * sin(cyc * 2 * pi))
            fy = max(0.0, 0.42 * sin(cyc * 2 * pi))
            foot = pos + A @ V(0.20 * d, 0.041 + fy, fz)
            toe = foot + A @ V(0.05 * d, 0.0, 0.20)
            thigh = hip + B @ V(0.145 * d, 0.06, 0.0)
            knee = (thigh + foot) * 0.5 + A @ V(0.03 * d, 0.0, 0.14)
            m.leg(foot, knee, thigh, d)
            m.rod(foot, toe, 0.041, 8, d)
            m.ball(toe, 0.041, 8, d, n=9, m=7)
            if fy < 0.05:
                m.soles.append((foot - up * 0.041, toe - up * 0.041))
        if mode == "run":
            hand_r = safe_hand(hip, B, imai, -1, -0.44, 0.54, 0.50)
            hand_l = safe_hand(hip, B, imai, 1, 0.46, 0.48 - 0.28 * swing, 0.26 + 0.28 * swing)
            draw_hose_spray(m, hand_r, pos + A @ V(-0.9, 0.15, 4.4), t, fx)
        else:
            # Pumping fist triumphantly alongside erupting geysers!
            hand_r = safe_hand(hip, B, imai, -1, -0.46, 1.08 + 0.25 * swing, 0.34)
            hand_l = safe_hand(hip, B, imai, 1, 0.48, 0.56 - 0.32 * swing, 0.24 + 0.30 * swing)
        for d, hand in [(-1, hand_r), (1, hand_l)]:
            sh = hip + B @ V(0.3312 * d, 0.872, 0.034)
            m.leg(sh, (sh + hand) * 0.5 + B @ V(0.10 * d, -0.16, -0.10), hand, d, 0.032)
            mitten(m, hand, sh, d, B)
        fx.breath(head, H, t)
        return head, H

    # Posed action modes (pushing cart, working nozzle, inspecting seep, cranking valve!)
    lean = 0.26 if mode == "inspect" else (0.18 if mode == "push" else 0.14)
    bob = -0.20 if mode in ("inspect", "work") else 0.04 * sin(t * 7.0)
    B = A @ tilt(lean)
    hip = pos + A @ V(0.0, leg_len + bob, 0.0)
    if mode == "push":
        hands = [
            safe_hand(hip, B, imai, -1, -0.44, 0.46, 0.56),
            safe_hand(hip, B, imai, 1, 0.44, 0.46, 0.56),
        ]
        draw_cracker_cart(m, pos + A @ V(0.0, 0.0, 2.05), yaw, t)
    elif mode == "valve":
        ang = t * 5.2
        hands = [
            safe_hand(hip, B, imai, -1, -0.42, 0.62 + 0.22 * sin(ang), 0.58),
            safe_hand(hip, B, imai, 1, 0.42, 0.62 - 0.22 * sin(ang), 0.58),
        ]
    elif mode == "inspect":
        hands = [
            safe_hand(hip, B, imai, -1, -0.40, 0.28 + 0.12 * sin(t * 5.0), 0.56),
            safe_hand(hip, B, imai, 1, 0.42, 0.55, 0.36),
        ]
    else:
        hands = [
            safe_hand(hip, B, imai, -1, -0.44, 0.32 + 0.10 * sin(t * 4.0), 0.48),
            safe_hand(hip, B, imai, 1, 0.44, 0.38, 0.42),
        ]
    expr = "smile" if mode == "push" else ("surprised" if mode == "inspect" else "determined")
    head, H = pose(m, t, imai, pos, yaw=yaw, lean=lean, bob=bob, nod=0.22 if mode == "inspect" else 0.08, hands=hands, id="Imai", expression=expr)
    if mode == "work":
        draw_hose_spray(m, hands[0], V(0.0, 0.20, 15.0), t, fx)
    fx.breath(head, H, t)
    return head, H


def draw_rival(m, t, fx):
    """Rival Mayor (who=4: L=1.184, w=0.50, sh_x=0.39) — laughs at Imai, mimics ice slip, ends buried!"""
    _, leg_len, _, _ = rig_constants(rival)
    # Shots 4 & 5: Zone A laughing & doing slippery ice-rink gag!
    if 10.2 <= t < 17.8:
        pos = V(-1.6, 0.0, 16.5)
        yaw = atan2(1.45 - pos[0], 15.0 - pos[2])  # Looks RIGHT at Imai, NOT at camera!
        A = rot(yaw)
        slip = ease(14.2, 14.9, t)
        wobble = 0.26 * sin(t * 9.5) * slip
        lean = -0.18 * (1.0 - slip) + 0.15 * cos(t * 8.0) * slip
        bob = 0.08 * abs(sin(t * 9.0))
        B = A @ roll(wobble) @ tilt(lean)
        hip = pos + A @ V(0.0, leg_len + bob, 0.0)
        if t < 14.2:
            # Pointing & belly-laughing right at Imai's hose!
            hands = [
                safe_hand(hip, B, rival, -1, -0.48, 0.45 + 0.16 * sin(t * 14.0), 0.34),
                safe_hand(hip, B, rival, 1, 0.46, 0.72, 0.56),
            ]
            expr = "smile"
        else:
            # Windmilling arms wildly mimicking slipping on ice!
            hands = [
                safe_hand(hip, B, rival, -1, -0.58, 0.85 + 0.42 * sin(t * 11.0), 0.28),
                safe_hand(hip, B, rival, 1, 0.58, 0.85 - 0.42 * sin(t * 11.0), 0.28),
            ]
            expr = "surprised"
        head, H = pose(m, t, rival, pos, yaw=yaw, lean=lean, bank=wobble, bob=bob, hands=hands, id="Rival", expression=expr)
        fx.breath(head, H, t)
        return
    # Shot 16 (callback): buried waist-deep in snowbank at z=34.5 waving a tiny shovel!
    if t >= 56.2:
        pos = V(2.2, -0.55, 34.4)
        yaw = atan2(-1.45 - pos[0], 28.0 - pos[2])  # Looks toward Imai rolling past!
        A = rot(yaw)
        B = A @ tilt(0.12)
        hip = pos + A @ V(0.0, leg_len, 0.0)
        wave = sin(t * 12.0)
        hands = [
            safe_hand(hip, B, rival, -1, -0.52, 0.96 + 0.28 * wave, 0.34),
            safe_hand(hip, B, rival, 1, 0.52, 0.78, 0.36),
        ]
        head, H = pose(m, t, rival, pos, yaw=yaw, lean=0.12, hands=hands, id="RivalBuried", expression="surprised")
        # Tiny wooden shovel waved in left hand
        m.rod(hands[0], hands[0] + V(0.0, 0.95, 0.0), 0.045, 44)
        m.box(hands[0] + V(0.0, 1.08, 0.0), (0.36, 0.32, 0.07), 35)
        fx.breath(head, H, t)


def draw_workers_and_townie(m, t, fx):
    # Zone B Shot 6: two frantic shoveling workers
    if 17.2 <= t < 22.2:
        for idx, (spec, ox, oz, yaw, phase) in enumerate([
            (worker1, -2.2, 49.0, 1.35, 0.0),
            (worker2, 2.2, 51.0, -1.35, 0.5),
        ]):
            _, leg_len, _, _ = rig_constants(spec)
            cyc = (t * 0.95 + phase) % 1.0
            lean = 0.42 * (1.0 - ease(0.35, 0.70, cyc)) - 0.14 * ease(0.45, 0.85, cyc)
            bob = -0.14 * max(0.0, 1.0 - abs(cyc - 0.25) * 4.0)
            A = rot(yaw)
            B = A @ tilt(lean)
            hip = V(ox, leg_len + bob, oz)
            raise_h = ease(0.35, 0.65, cyc) * (1.0 - ease(0.75, 0.98, cyc))
            hands = [
                safe_hand(hip, B, spec, -1, -0.44, 0.24 + 0.68 * raise_h, 0.50),
                safe_hand(hip, B, spec, 1, 0.44, 0.28 + 0.64 * raise_h, 0.46),
            ]
            pose(m, t, spec, V(ox, 0.0, oz), yaw=yaw, lean=lean, bob=bob, hands=hands, id=f"Worker{idx+1}", expression="determined")
            # Shovel handle bridging hands toward snow pile
            shv_tip = hands[0] + A @ V(0.18, -0.25 + 0.72 * raise_h, 0.95)
            m.rod(hands[1], shv_tip, 0.048, 44)
            m.box(shv_tip, (0.58, 0.44, 0.09), 35, R=A @ tilt(0.35))

    # Zone B Shot 9: Driver standing atop the snowbank beside stalled plow waving arms!
    if 29.2 <= t < 33.2:
        _, leg_len, _, _ = rig_constants(worker2)
        dpos = V(2.9, 1.1, 64.8)
        dyaw = -1.25  # Looks at stalled plow!
        A = rot(dyaw)
        B = A @ tilt(0.06)
        hip = dpos + A @ V(0.0, leg_len, 0.0)
        wv = sin(t * 11.0)
        hands = [
            safe_hand(hip, B, worker2, -1, -0.52, 1.05 + 0.28 * wv, 0.26),
            safe_hand(hip, B, worker2, 1, 0.52, 1.05 - 0.28 * wv, 0.26),
        ]
        pose(m, t, worker2, dpos, yaw=dyaw, hands=hands, id="DriverStuck", expression="surprised")

    # Townie watching Imai from east sidewalk in Shot 1-2 & Shot 13!
    if t < 6.8 or (44.8 <= t < 53.5):
        _, leg_len, _, _ = rig_constants(townie)
        tpos = V(4.2, 0.0, 14.2)
        tyaw = -1.75 if t < 6.8 else atan2(2.45 - 4.2, lerp(6.0, 26.5, ease(44.8, 49.2, t)) - 14.2)
        A = rot(tyaw)
        B = A @ tilt(0.04)
        hip = tpos + A @ V(0.0, leg_len, 0.0)
        cheer = 1.0 if t >= 44.8 else 0.0
        hands = [
            safe_hand(hip, B, townie, -1, -0.46, 0.42 + 0.65 * cheer + 0.16 * cheer * sin(t * 10), 0.25),
            safe_hand(hip, B, townie, 1, 0.46, 0.42 + 0.65 * cheer - 0.16 * cheer * sin(t * 10), 0.25),
        ]
        pose(m, t, townie, tpos, yaw=tyaw, hands=hands, id="Townie", expression="surprised" if t >= 44.8 else "neutral")


def animate(m, t):
    fx = m.air
    st = world_state(t)
    m.uniforms.update(
        melt=st["melt"],
        stormLevel=st["stormLevel"],
        rust=st["rust"],
        seep=st["seep"],
        nozzlePulse=st["nozzlePulse"],
        sinkMelt=st["sinkMelt"],
        normalBlend=0.68,
        burst=V(0.0, 1.5, 16.0) if 44.8 <= t <= 49.5 else SEEP_POS + up * 0.5,
        flash=1.35 * float(np.exp(-((t - 45.3) / 0.35) ** 2)) if 44.9 <= t <= 46.5 else 0.0,
    )

    # Continuous dynamic snowfall around active camera (heavier during dusk/night storm!)
    snow_count = 640 if 25.0 <= t < 33.2 else (420 if 6.8 <= t < 25.8 else 260)
    fx.snow(m.eye, t, count=snow_count, span=22)

    # Spinning valve wheel rotates furiously during Shot 12!
    wheel_ang = t * 5.2 if 41.3 <= t <= 45.0 else (45.0 * 5.2 if t > 45.0 else 0.0)
    draw_valve_wheel(m, wheel_ang)

    # Characters
    draw_imai(m, t, fx)
    draw_rival(m, t, fx)
    draw_workers_and_townie(m, t, fx)

    # Dynamic Snowplow truck (visible in Zone B Shots 3, 7, 8, 9!)
    if 6.8 <= t <= 33.5:
        pz = plow_z(t)
        is_stuck = t >= 27.5
        draw_snowplow(m, pz, t, stuck=is_stuck)
        if 21.8 <= t <= 26.2:
            # Big rolling snow plumes blasting off plow blade!
            for side in (-1, 1):
                fx.powder(V(side * 2.4, 1.4, pz + 3.2), (t * 2.1 + side * 0.3) % 1.0, size=3.4)
        if is_stuck:
            fx.smoke(V(0.0, 2.2, pz + 2.0), t, r=1.15)

    # Zone B shoveling snow arcs
    if 17.2 <= t < 22.2:
        draw_shovel_arcs(m, t, fx)

    # Zone C bubbling seep steam + glowing bubbles
    if 32.5 <= t <= 37.5:
        for i in range(6):
            by = ((t * 1.4 + i * 0.17) % 1.0) * 0.75
            ba = i * 1.05 + t * 1.8
            m.ball(SEEP_POS + V(0.9 * cos(ba), by + 0.06, 0.9 * sin(ba)), 0.11 + 0.04 * (1 - by), 49, n=8, m=6)
        fx.smoke(SEEP_POS + up * 0.4, t, r=1.55)

    # Zone D underground cutaway pipe glowing water beads
    if 36.5 <= t <= 42.0:
        draw_pipe_water_beads(m, t, fx)

    # Zone A erupting street geysers!
    if t >= 44.6:
        draw_nozzle_geysers(m, t, fx, st["nozzlePulse"])
        # Rising warm mist along cleared road
        if t >= 47.0:
            for nz in [9.0, 18.0, 27.0]:
                fx.smoke(V(0.0, 0.35, nz), t + nz * 0.2, r=1.2)

    # Zone E giant faucet & cracking ice block analogy
    if 53.0 <= t <= 57.0:
        draw_sink_analogy(m, t, fx)

    # Distant swooping winter birds above Zone A sky for alive atmosphere
    if t < 18.0 or t >= 44.8:
        for j in range(3):
            bx = -9.0 + (t * 2.1 + j * 4.5) % 18.0
            by = 14.5 + 0.8 * sin(t * 2.2 + j) + j * 0.7
            bz = 26.0 + 3.0 * cos(t * 0.9 + j)
            for d in (-1, 1):
                m.rod(V(bx, by, bz), V(bx + 0.15, by + 0.4 * sin(t * 10.0 + j), bz + 0.65 * d), 0.06, 35, 0, 6)


# --- 16 Fast-Paced, Unobstructed 3rd-Person POV Shots (avg 3.75s/shot, ZERO static holds!) ---
def _build_shots():
    shots = []

    # 1. Hook — Imai sprinting & spraying sizzling water arc across snowy street (0.0 - 3.6s)
    shots.append(Shot("hook_spray", 0.0, [
        (0.0, (5.2, 3.6, -2.0), (0.6, 1.8, 4.4), 68, -3),
        (1.8, (5.6, 3.4, 3.4), (0.7, 1.7, 9.2), 66, 2),
        (3.6, (5.2, 3.5, 9.2), (0.5, 1.7, 14.4), 66, -2),
    ], light="noon", shadow=((0, 0, 12), 28), sd=0.14))

    # 2. Hook Crackers — dynamic push past golden cracker cart & bakery awning (3.6 - 6.8s)
    shots.append(Shot("hook_crackers", 3.6, [
        (3.6, (4.8, 3.4, 6.2), (-0.8, 1.7, 12.8), 66, 2),
        (5.2, (5.0, 3.2, 10.6), (-0.8, 1.6, 16.8), 64, -2),
        (6.8, (4.6, 3.4, 15.2), (-0.8, 1.7, 20.8), 66, 0),
    ], light="noon", shadow=((0, 0, 16), 28), sd=0.14))

    # 3. Stakes Blizzard — dusk crane push down Zone B as snow buries storefronts (6.8 - 10.4s)
    shots.append(Shot("stakes_blizzard", 6.8, [
        (6.8, (-5.0, 6.2, 36.5), (0.0, 2.8, 50.0), 66, -3),
        (8.6, (-4.2, 5.6, 40.5), (0.2, 2.4, 54.0), 64, 2),
        (10.4, (-3.6, 5.0, 44.5), (0.2, 2.3, 58.0), 62, 0),
    ], light="dusk", shadow=((0, 0, 50), 34), sd=0.15))

    # 4. Doubter Laugh — 3/4 side POV watching Rival point & laugh AT Imai (10.4 - 14.2s)
    shots.append(Shot("doubter_laugh", 10.4, [
        (10.4, (4.0, 3.3, 25.0), (0.0, 1.8, 15.7), 66, -2),
        (12.3, (3.4, 3.1, 24.4), (0.0, 1.8, 15.7), 66, 2),
        (14.2, (2.6, 3.2, 23.6), (0.0, 1.8, 15.7), 66, -2),
    ], light="dusk", shadow=((0, 0, 16), 26), sd=0.14))

    # 5. Ice Rink Gag — Dutch-tilt side orbit of Rival mimicking slipping wildly! (14.2 - 17.6s)
    shots.append(Shot("ice_rink_gag", 14.2, [
        (14.2, (3.2, 2.8, 21.6), (-1.4, 1.7, 16.5), 54, 4),
        (15.9, (2.6, 2.4, 22.0), (-1.5, 1.8, 16.5), 52, -5),
        (17.6, (2.0, 2.6, 21.2), (-1.5, 1.7, 16.5), 54, 3),
    ], light="dusk", shadow=((0, 0, 16), 22), sd=0.13))

    # 6. Shovel Crew — fast side-tracking dolly past workers hurling parabolic snow arcs! (17.6 - 21.8s)
    shots.append(Shot("shovel_crew", 17.6, [
        (17.6, (-4.2, 3.8, 41.2), (0.0, 2.2, 50.0), 64, -2),
        (19.7, (-3.4, 4.1, 42.6), (0.0, 2.5, 50.5), 62, 2),
        (21.8, (-2.6, 3.8, 43.8), (0.0, 2.3, 51.0), 62, -2),
    ], light="dusk", shadow=((0, 0, 50), 28), sd=0.14))

    # 7. Plow Charge — low heroic side-chase racing ahead of roaring snowplow blade! (21.8 - 25.8s)
    shots.append(Shot("plow_charge", 21.8, [
        (21.8, (-5.2, 3.4, 52.8), (0.0, 1.8, 44.2), 68, -3),
        (23.8, (-5.0, 3.6, 61.5), (0.0, 1.8, 53.0), 68, 3),
        (25.8, (-4.8, 3.8, 72.0), (0.0, 1.8, 63.6), 66, -2),
    ], light="dusk", shadow=((0, 0, 56), 34), sd=0.14, fast=((21.8, 25.8),)))

    # 8. Storm Buried — dramatic night blizzard crane push swallowing Zone B doorways! (25.8 - 29.6s)
    shots.append(Shot("storm_buried", 25.8, [
        (25.8, (5.2, 7.2, 46.5), (0.0, 2.8, 63.0), 66, 2),
        (27.7, (4.4, 6.2, 51.0), (0.0, 2.4, 64.5), 64, -3),
        (29.6, (3.6, 5.4, 54.5), (0.0, 2.2, 65.5), 62, 2),
    ], light="night", shadow=((0, 0, 60), 34), sd=0.15))

    # 9. Plow Stuck — Dutch-tilt close 3/4 POV of buried plow + waving driver! (29.6 - 33.0s)
    shots.append(Shot("plow_stuck", 29.6, [
        (29.6, (-5.2, 3.6, 58.0), (1.0, 2.2, 64.8), 60, 5),
        (31.3, (-4.6, 3.9, 59.0), (1.2, 2.3, 64.8), 58, -4),
        (33.0, (-4.0, 3.7, 60.0), (1.2, 2.2, 64.8), 58, 2),
    ], light="night", shadow=((0, 0, 64), 24), sd=0.13))

    # 10. Seep Discovery — Zone C stone alley, Imai crouching at bubbling warm crack! (33.0 - 37.0s)
    shots.append(Shot("seep_discovery", 33.0, [
        (33.0, (-26.0, 3.8, 22.8), (-33.8, 1.3, 13.0), 66, -2),
        (35.0, (-27.4, 3.3, 20.6), (-34.6, 1.2, 13.6), 64, 2),
        (37.0, (-28.8, 3.0, 18.8), (-35.0, 1.1, 13.8), 62, 0),
    ], light="alpine", shadow=((-36, 0, 14), 24), sd=0.14))

    # 11. Pipe Cutaway — Zone D tracking dolly straight down open earth cross-section! (37.0 - 41.5s)
    shots.append(Shot("pipe_cutaway", 37.0, [
        (37.0, (24.6, 3.2, 6.2), (35.8, 1.8, 9.6), 66, -2),
        (39.2, (24.2, 3.4, 14.0), (35.8, 1.8, 14.2), 66, 2),
        (41.5, (24.6, 3.3, 21.6), (35.8, 1.8, 18.8), 66, -1),
    ], light="alpine", shadow=((36, 0, 14), 26), sd=0.14))

    # 12. Valve Crank — kinetic 3/4 push on Imai wrenching the spinning brass valve! (41.5 - 44.8s)
    shots.append(Shot("valve_crank", 41.5, [
        (41.5, (2.2, 3.0, 14.8), (-2.6, 1.7, 19.0), 56, -3),
        (43.2, (1.6, 2.7, 15.8), (-2.7, 1.8, 19.0), 53, 3),
        (44.8, (1.0, 2.5, 16.6), (-2.8, 1.8, 19.0), 52, -2),
    ], light="alpine", shadow=((-2, 0, 19), 20), sd=0.13))

    # 13. HERO Nozzle Eruption — avalanche-grade high-arc chase down ALL 10 steaming geysers! (44.8 - 49.2s)
    shots.append(Shot("nozzle_eruption", 44.8, [
        (44.8, (5.2, 4.8, -0.4), (0.8, 2.0, 8.6), 72, -4),
        (47.0, (5.5, 5.4, 9.8), (0.9, 2.1, 18.2), 72, 4),
        (49.2, (5.2, 5.0, 20.4), (0.9, 2.0, 27.6), 72, -2),
    ], light="alpine", shadow=((0, 0, 16), 34), sd=0.13, fast=((44.8, 49.2),), rush=((45.0, 48.0),)))

    # 14. Rust Reveal — golden dawn sweep showcasing glowing rusty-orange cleared road! (49.2 - 53.5s)
    shots.append(Shot("rust_reveal", 49.2, [
        (49.2, (-4.2, 5.6, 0.2), (1.0, 1.4, 11.4), 68, -2),
        (51.4, (-3.6, 6.2, 7.2), (1.0, 1.4, 18.4), 68, 2),
        (53.5, (-3.0, 5.4, 14.6), (1.0, 1.4, 25.4), 66, 0),
    ], light="dawn", shadow=((0, 0, 18), 32), sd=0.15))

    # 15. Sink Analogy — snappy Zone E cutaway of giant faucet cracking giant ice block! (53.5 - 56.5s)
    shots.append(Shot("sink_analogy", 53.5, [
        (53.5, (-28.6, 4.1, 54.6), (-36.0, 2.6, 62.0), 62, -3),
        (55.0, (-29.4, 3.7, 55.8), (-36.0, 2.5, 62.0), 60, 3),
        (56.5, (-30.2, 3.8, 57.0), (-36.0, 2.4, 62.0), 60, -1),
    ], light="dawn", shadow=((-36, 0, 62), 22), sd=0.13))

    # 16. Callback Loop — Zone A/B seam: buried Rival waving tiny shovel behind Imai's steaming cart! (56.5 - 60.0s)
    shots.append(Shot("callback_loop", 56.5, [
        (56.5, (-4.6, 3.4, 22.8), (0.2, 1.5, 31.2), 62, -2),
        (58.2, (-4.9, 3.8, 21.8), (0.4, 1.6, 32.0), 62, 2),
        (60.0, (-5.2, 4.3, 20.5), (0.5, 1.6, 32.5), 64, 0),
    ], light="dawn", shadow=((0, 0, 28), 28), sd=0.14))

    return shots


CUES = [
    (0.20, "step"), (0.65, "step"), (1.10, "step"), (1.55, "step"), (2.10, "pass"),
    (3.75, "click"), (4.55, "step"), (5.30, "step"), (6.10, "chime"),
    (7.00, "wind"), (8.40, "rumble"), (9.80, "wind"),
    (10.65, "click"), (12.10, "chime"), (14.40, "ski"), (15.60, "click"), (16.90, "thump"),
    (18.00, "step"), (18.90, "thump"), (20.00, "step"), (20.90, "thump"),
    (22.10, "rumble"), (23.40, "pass"), (24.60, "pass"), (25.50, "thump"),
    (26.20, "wind"), (27.40, "rumble"), (28.90, "wind"),
    (29.90, "thump"), (30.50, "crack"), (32.00, "click"),
    (33.30, "step"), (34.40, "chime"), (35.80, "pass"),
    (37.40, "pass"), (39.00, "pass"), (40.50, "click"),
    (41.80, "click"), (42.80, "click"), (43.90, "crack"),
    (45.00, "thump"), (45.25, "rumble"), (45.70, "pass"), (46.80, "pass"), (48.00, "chime"),
    (49.50, "wind"), (51.20, "chime"),
    (53.80, "pass"), (54.85, "crack"), (55.55, "thump"),
    (56.80, "chime"), (58.10, "step"), (59.20, "chime"),
]

scene = Scene(
    length=LENGTH,
    fps=FPS,
    shots=_build_shots(),
    world=world_mesh,
    animate=animate,
    cast=CAST,
    signs=("NAGAOKA", "3M SNOW!", "SHOSETSU"),
    shader=SHADER,
    music=1.0,
    cues=CUES,
)
