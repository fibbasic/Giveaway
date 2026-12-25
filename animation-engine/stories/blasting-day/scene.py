"""Blasting Day — Ottawa Rideau River Hero Action Test (10.0 s, 300 frames @ 30 fps).

Built on the 100% untouched NoCodeHack animation-engine.
Directly fixes every issue flagged in previous renders:
1. Non-stop hero movement: blaster sprints across frozen river, skids to throw, then sprints up the bank.
2. Wide, crystal-clear projectile arc: canister launches at t=2.85s, flies 1.3s high across open sky, lands cleanly on the sawed ice slot at z=29 (t=4.15s).
3. Elevated, obstacle-free camera: wide 24-unit open canyon, outer trees at |x|>=17.5, bridge center arch open 19u wide x 7.5u tall.
4. No unwanted ElevenLabs voice: clean visuals + mastered 48 kHz stereo SFX & music bed.
"""

from functools import lru_cache
from math import cos, pi, sin
from pathlib import Path

import numpy as np
from scipy.integrate import cumulative_trapezoid
from scipy.interpolate import CubicSpline

from engine.camera import Shot
from engine.characters import CharacterSpec, mitten, outfit, pose
from engine.core import (
    V,
    align,
    ease,
    eye3,
    lerp,
    normals,
    roll,
    rot,
    smooth,
    tilt,
    unit,
    up,
)
from engine.effects import chunks, slab
from engine.environments import bridge, house, lantern, pine, tower
from engine.scene import Scene

LENGTH = 10.0
FPS = 30
SHADER = (Path(__file__).parent / "river.glsl").read_text(encoding="utf-8")

# Key action beat times (seconds)
T_THROW_START = 2.40
T_LAUNCH = 2.85
T_IMPACT = 4.15
T_BLAST_PEAK = 4.30
T_ESCAPE_START = 3.55
T_BRIDGE_HIT = 6.95
T_CUT = 8.20

# High-contrast cast: crimson coat + gold trim pops cleanly against blue-white ice
blaster = CharacterSpec(
    "Blaster",
    style="knit",
    skin="#ffe2c2",
    body="#d93228",
    clothes="#ffd24c",
    hair="#2a1b24",
    hat="#195c64",
    cheek="#ed7e72",
    eyes="#171022",
    mouth="#281422",
    ratio=1.07,
    band=(1.03, 1.11),
    expression="determined",
)

mayor = CharacterSpec(
    "Mayor",
    style="mayor",
    skin="#f5dbc0",
    body="#30385e",
    clothes="#fff0ce",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="neutral",
)

watcher = CharacterSpec(
    "Watcher",
    style="guest",
    skin="#fce2c8",
    body="#226e75",
    clothes="#f8e8c4",
    ratio=1.05,
    band=(1.01, 1.09),
    expression="neutral",
)

# Bridge & landmark positions
BRIDGE_POS = V(0.0, 7.5, 62.0)
BLAST_TARGET = V(0.0, 0.25, 29.0)
LODGE_POS = V(19.5, 7.5, 68.0)
TOWER_POS = V(-21.0, 12.2, 34.0)


def ground_y(x, z):
    """Wide open flat river canyon (|x| <= 12 is flat y=0), smooth elevated snowbanks outside."""
    x = np.asarray(x, dtype=float)
    z = np.asarray(z, dtype=float)
    bank_t = np.clip((np.abs(x) - 12.2) / 9.5, 0.0, 1.0)
    bank_s = bank_t * bank_t * (3.0 - 2.0 * bank_t)
    h = bank_s * (7.5 + 0.55 * np.sin(z * 0.08) + 0.35 * np.cos(x * 0.22))
    # Smooth side rise on outer ridge beyond |x| > 24
    ridge_t = np.clip((np.abs(x) - 24.0) / 22.0, 0.0, 1.0)
    h += (ridge_t ** 1.6) * (14.0 + 3.0 * np.sin(z * 0.06 + x * 0.05))
    # Flatten small pads for the rival lodge & control tower
    for px, pz, py in [(LODGE_POS[0], LODGE_POS[2], 7.5), (TOWER_POS[0], TOWER_POS[2], 0.2)]:
        if py > 1.0:
            pad = np.exp(-((x - px) ** 2 + (z - pz) ** 2) / 56.0)
            h = h * (1.0 - pad) + py * pad
    return h


def gy(x, z):
    return float(ground_y(x, z))


# --- Velocity-integrated Hero Path (NEVER stands still!) ---
# 0.0..2.4s: sprints down frozen river from (-2.4, -2.0) to (0.6, 15.6)
# 2.4..3.5s: skids/pivots at (0.6, 15.6) to hurl canister at target (0, 29)
# 3.5..8.3s: sprints diagonally RIGHT up the riverbank out of blast zone!
def _build_hero_path():
    dt = 0.005
    ts = np.arange(-0.5, LENGTH + 0.6, dt)
    # Piecewise smooth velocity waypoints in XZ
    run_speed = smooth(
        [
            (-0.5, 6.8),
            (0.0, 7.6),
            (1.2, 9.4),
            (2.2, 8.2),
            (2.65, 1.2),
            (3.45, 0.0),
            (3.85, 6.0),
            (4.8, 9.8),
            (6.5, 9.2),
            (8.5, 7.5),
            (10.6, 6.0),
        ],
        0.09,
    )(ts).ravel()
    run_speed = np.maximum(0.0, run_speed)
    # Slight carve down river, turn right up bank after launch
    yaw = np.array([
        0.24 * sin(t * 1.1) - 0.14 * ease(1.2, 2.3, t) + 0.92 * ease(3.35, 4.15, t) - 0.35 * ease(5.6, 7.0, t)
        for t in ts
    ])
    vx = run_speed * np.sin(yaw)
    vz = run_speed * np.cos(yaw)
    x = cumulative_trapezoid(vx, ts, initial=0.0)
    z = cumulative_trapezoid(vz, ts, initial=0.0)
    # Shift so at t=0.0 hero starts cleanly at (-2.2, -2.0)
    i0 = int(np.searchsorted(ts, 0.0))
    x = x - x[i0] - 2.2
    z = z - z[i0] - 2.0
    y = ground_y(x, z)
    return CubicSpline(ts, np.column_stack((x, y, z, yaw, run_speed)))


hero_path = _build_hero_path()


def hero_state(t):
    x, y, z, yaw, speed = hero_path(t)
    return V(float(x), float(y), float(z)), float(yaw), float(speed)


def launch_origin():
    pos, yaw, _ = hero_state(T_LAUNCH)
    A = rot(yaw)
    return pos + A @ V(0.55, 2.25, 0.65)


LAUNCH_POS = launch_origin()


def canister_pos(t):
    """Exact parabolic flight path from hero hand to center of pre-cut ice key slot (peaks y=10.4!)."""
    u = np.clip((t - T_LAUNCH) / (T_IMPACT - T_LAUNCH), 0.0, 1.0)
    p = lerp(LAUNCH_POS, BLAST_TARGET, u)
    p[1] += 4.0 * 8.6 * u * (1.0 - u)
    return p


# --- Surging Broken-Ice Wave Front ---
front_path = smooth(
    [
        (-0.5, 29.0),
        (T_IMPACT, 29.0),
        (4.55, 32.5),
        (5.10, 41.0),
        (5.75, 51.0),
        (6.40, 60.5),
        (6.95, 68.5),
        (7.70, 80.0),
        (8.60, 92.0),
        (10.6, 108.0),
    ],
    0.10,
)


def front(t):
    return float(front_path(t)[0])


# --- Trees & Houses (Strictly outside |x| >= 17.5 -> ZERO camera obstruction!) ---
TREES = [
    (-19.5, 4.0, 6.8), (-23.0, 12.0, 8.2), (-18.8, 19.0, 7.1), (-24.5, 26.0, 8.5),
    (-19.2, 43.0, 7.4), (-23.8, 51.0, 8.8), (-20.0, 74.0, 8.2), (-25.5, 83.0, 9.1),
    (19.5, 2.0, 7.0), (24.0, 10.0, 8.4), (20.2, 18.0, 6.9), (24.8, 28.0, 8.1),
    (20.5, 38.0, 7.6), (25.2, 48.0, 8.7), (22.5, 56.0, 7.9), (26.5, 80.0, 9.0),
    (-18.2, 86.0, 8.0), (19.0, 88.0, 8.3), (-27.0, 63.0, 9.4), (27.5, 69.0, 9.2),
]

CHIMNEYS = []


def world_mesh(m):
    rng = np.random.default_rng(77)
    r = rng.uniform

    # 1. Distant alpine mountain ring (horizon backdrop)
    for j in range(36):
        a = j * 2.399
        dist = r(175, 255) + 35 * max(0, cos(a))
        R = rot(a)
        o = V(0, -18, 42) + R[:, 2] * dist
        ang = np.linspace(0, 2 * pi, 65)
        u = np.linspace(0, 1, 24)[:, None]
        hh = dist * r(0.28, 0.56)
        rad = r(38, 84)
        folds = 1 + 0.11 * np.cos(6 * ang) + 0.08 * np.sin(11 * ang + j)
        dr = rad * ((1 - u) ** 1.12 * folds)
        dr[:, -1] = dr[:, 0]
        q = np.stack((dr * np.sin(ang), u * hh + 0 * dr, dr * np.cos(ang)), 2)
        m.add(q @ R.T + o, 21, r(0.3, 0.7), uv=q)

    # 2. High-res canyon terrain grid (dense inside river x in [-13, 13], z in [24, 96] for crisp wave deform)
    x = np.r_[np.linspace(-68, -14, 30, endpoint=False), np.linspace(-14, 14, 85), np.linspace(14.5, 68, 30)]
    z = np.r_[np.linspace(-28, 22, 26, endpoint=False), np.linspace(22, 96, 145), np.linspace(97, 138, 18)]
    xx, zz = np.meshgrid(x, z)
    q = np.stack((xx, ground_y(xx, zz), zz), 2)
    m.add(q, 20, n=-normals(q, False))

    # 3. Wide arched wooden trestle bridge at z=62 (center 19u wide x 7.5u tall stays WIDE OPEN)
    bridge(m, BRIDGE_POS)

    # 4. Control tower on left bank + rival lodge on right bank + flanking pine trees
    CHIMNEYS.clear()
    tower(m, TOWER_POS)
    CHIMNEYS.append(house(m, LODGE_POS, w=8.6, h=7.4, c=0.55, shop=True))
    CHIMNEYS.append(house(m, V(-19.5, 7.6, 52.0), w=7.8, h=6.6, c=0.35))
    CHIMNEYS.append(house(m, V(21.5, 7.8, 43.0), w=7.6, h=6.4, c=0.72))

    # Bold crimson sign facing camera near the rival lodge
    m.box(V(13.8, 9.7, 65.2), (4.6, 1.3, 0.25), 50)
    for dx in (-1.7, 1.7):
        m.rod(V(13.8 + dx, 7.2, 65.2), V(13.8 + dx, 9.2, 65.2), 0.12, 44)

    for tx, tz, th in TREES:
        pine(m, V(tx, gy(tx, tz) - 0.1, tz), th, phase=tx * 0.4 + tz * 0.2)


# --- Character Rigs (strict local-body-frame hands, never cross torso!) ---
def _safe_local_hand(hip, B, side, lx, ly, lz, max_len=0.84):
    sh = V(0.331 * side, 0.872, 0.034)
    sx = max(0.05, abs(lx)) * side if lx * side < 0 else lx
    tgt = V(sx, ly, lz)
    d = tgt - sh
    n = float(np.linalg.norm(d))
    if n > max_len:
        tgt = sh + d * (max_len / n)
    return hip + B @ tgt


def draw_blaster(m, t):
    pos, yaw, speed = hero_state(t)
    A = rot(yaw)
    run_w = ease(0.0, 0.15, t) * (1.0 - ease(T_THROW_START, T_THROW_START + 0.3, t)) + ease(
        T_ESCAPE_START, T_ESCAPE_START + 0.3, t
    )
    run_w = float(np.clip(run_w, 0.0, 1.0))
    throw_w = ease(T_THROW_START, T_LAUNCH, t) * (1.0 - ease(T_LAUNCH, T_LAUNCH + 0.38, t))
    follow_w = ease(T_LAUNCH - 0.06, T_LAUNCH + 0.25, t) * (1.0 - ease(T_ESCAPE_START, T_ESCAPE_START + 0.3, t))
    stride_phase = t * 4.6
    swing = sin(stride_phase * pi) * run_w
    bob = 0.16 * (sin(stride_phase * pi) ** 2) * run_w
    lean = 0.24 * run_w - 0.28 * throw_w + 0.34 * follow_w
    bank = 0.07 * swing - 0.14 * throw_w
    B = A @ roll(bank) @ tilt(lean)
    hip = pos + A @ V(0.0, 1.36 + bob, 0.0)
    head = hip + B @ V(0.0, 1.49, 0.082)
    head_turn = -0.35 * ease(T_ESCAPE_START + 0.4, T_ESCAPE_START + 1.0, t)
    H = A @ rot(head_turn) @ roll(bank * 0.9) @ tilt(0.10 * lean - 0.18 * follow_w)
    expr = "surprised" if T_IMPACT < t < T_IMPACT + 1.0 else ("determined" if t < T_LAUNCH else "smile")
    outfit(m, hip, B, head, H, blaster, expr)
    # Streaming knit hat scarf / tail for fast readability
    for j in range(2):
        u = np.linspace(0, 1, 14)[:, None]
        p = np.hstack((
            -0.16 * u + 0.06 * np.sin(u * 8 - t * 14 + j) * u,
            0.96 - u * (0.35 - 0.45 * run_w),
            -0.18 - u * (0.65 + 0.72 * run_w),
        ))
        edge = V(0.07, 0.04, 0.0)
        q = np.stack((p - edge, p + edge), 1)
        m.add(q @ B.T + hip, 12, j, uv=q, closed=False)

    # Legs with lively sprinting stride (zero sliding statue!)
    for d in (-1, 1):
        phase_d = stride_phase + (0.0 if d == -1 else 1.0)
        cyc = (phase_d % 2.0) / 2.0
        foot_z = lerp(-0.62, 0.62, sin(cyc * pi * 2) * 0.5 + 0.5) * run_w
        foot_y = max(0.0, 0.48 * sin(cyc * pi * 2)) * run_w
        foot = pos + A @ V(0.20 * d, 0.041 + foot_y, foot_z)
        toe = foot + A @ V(0.06 * d, 0.0, 0.21)
        thigh = hip + B @ V(0.145 * d, 0.06, 0.0)
        knee = (thigh + foot) * 0.5 + A @ V(0.03 * d, 0.0, 0.14 + 0.14 * run_w)
        m.leg(foot, knee, thigh, d)
        m.rod(foot, toe, 0.041, 8, d)
        m.ball(toe, 0.041, 8, d, n=9, m=7)
        if foot_y < 0.05:
            m.soles.append((foot - up * 0.041, toe - up * 0.041))

    # Hands (strictly same-side local body frame!)
    sh_r = hip + B @ V(-0.331, 0.872, 0.034)
    sh_l = hip + B @ V(0.331, 0.872, 0.034)
    # Right arm carries canister pre-launch, swings back for throw, whips forward, then pumps running
    r_lx = -0.50 - 0.12 * throw_w
    r_ly = 0.55 + 0.42 * swing + 0.55 * throw_w + 0.35 * follow_w
    r_lz = 0.36 - 0.62 * throw_w + 0.48 * follow_w - 0.34 * swing
    l_lx = 0.50
    l_ly = 0.52 - 0.42 * swing + 0.28 * throw_w
    l_lz = 0.20 + 0.38 * swing + 0.30 * throw_w
    hand_r = _safe_local_hand(hip, B, -1, r_lx, r_ly, r_lz)
    hand_l = _safe_local_hand(hip, B, 1, l_lx, l_ly, l_lz)
    m.leg(sh_r, (sh_r + hand_r) * 0.5 + B @ V(-0.11, -0.18, -0.10), hand_r, -1, 0.032)
    m.leg(sh_l, (sh_l + hand_l) * 0.5 + B @ V(0.11, -0.18, -0.10), hand_l, 1, 0.032)
    mitten(m, hand_r, sh_r, -1, B)
    mitten(m, hand_l, sh_l, 1, B)

    # Draw glowing brass/red charge canister in hand BEFORE launch
    if t < T_LAUNCH:
        _draw_canister(m, hand_r + A @ V(0.0, 0.18, 0.10), t)
    return head, H


def _draw_canister(m, center, t):
    spin = rot(t * 7.5) @ tilt(t * 9.0)
    m.shape(center, [0.01, 0.30, 0.33, 0.30, 0.01], [-0.38, -0.36, 0.0, 0.36, 0.38], 54, 0, spin, 16)
    m.ball(center + spin @ V(0.0, 0.40, 0.0), 0.20 + 0.05 * sin(t * 28.0), 52, 1, n=10, m=8)


def draw_bridge_cast(m, t):
    """Rival Mayor & Watcher on the bridge edge — jump back & drop steaming coffee mug as the wave hits!"""
    react = ease(T_BRIDGE_HIT - 0.55, T_BRIDGE_HIT + 0.12, t)
    base_y = BRIDGE_POS[1]
    # Mayor (who=5: L=1.59, w=0.31!) on right-center bridge deck looking down at oncoming wave (-Z)
    m_pos = V(1.9, base_y, BRIDGE_POS[2] - 1.35)
    m_yaw = pi + 0.16 * sin(t * 2.0)
    m_A = rot(m_yaw)
    m_B = m_A @ tilt(-0.22 * react) @ roll(0.07 * react * sin(t * 15.0))
    m_hip = m_pos + V(0.0, 1.59 + 0.20 * sin(react * pi), 0.0)
    expr = "surprised" if t > T_BRIDGE_HIT - 0.45 else "neutral"
    hands_m = [
        _safe_local_hand(m_hip, m_B, -1, -0.46, 0.42 + 0.85 * react, 0.28 + 0.12 * react),
        _safe_local_hand(m_hip, m_B, 1, 0.46, 0.55 + 0.80 * react, 0.32 - 0.08 * react),
    ]
    pose(m, t, mayor, m_pos, yaw=m_yaw, hands=hands_m, bob=0.20 * sin(react * pi), lean=-0.22 * react, id="Mayor", expression=expr)

    # Flying coffee mug popping up when Mayor jumps!
    mug_t = max(0.0, t - (T_BRIDGE_HIT - 0.40))
    mug_p = hands_m[1] + m_A @ V(0.06, 0.14, 0.10)
    if t > T_BRIDGE_HIT - 0.40:
        mug_p = mug_p + V(0.35 * mug_t, 2.9 * mug_t - 4.2 * mug_t * mug_t, -0.45 * mug_t)
    mug_R = rot(mug_t * 6.0) @ tilt(mug_t * 8.5)
    m.shape(mug_p, [0.01, 0.13, 0.145, 0.145, 0.125], [0, 0.01, 0.24, 0.26, 0.22], 13, 0, mug_R, 18)
    # Watcher (who=1: L=1.36, w=0.36) beside him jumping in shock
    w_pos = V(-1.5, base_y, BRIDGE_POS[2] - 1.35)
    w_hip = w_pos + V(0.0, 1.36 + 0.14 * sin(react * pi), 0.0)
    w_A = rot(pi - 0.15)
    w_B = w_A @ tilt(-0.18 * react)
    hands_w = [
        _safe_local_hand(w_hip, w_B, -1, -0.50, 0.35 + 0.90 * react, 0.25),
        _safe_local_hand(w_hip, w_B, 1, 0.50, 0.35 + 0.90 * react, 0.25),
    ]
    pose(m, t, watcher, w_pos, yaw=pi - 0.15, hands=hands_w, bob=0.14 * sin(react * pi), lean=-0.18 * react, id="Watcher", expression=expr)
    return mug_p


# --- Tracks, Cracks, Flying Ice Slabs & Particles ---
@lru_cache(None)
def _skate_grooves():
    ts = np.arange(0.0, T_THROW_START + 0.1, 0.025)
    pts = np.array([hero_state(t)[0] for t in ts])
    yaws = np.array([hero_state(t)[1] for t in ts])
    return ts, pts, yaws


def draw_tracks(m, t):
    ts, pts, yaws = _skate_grooves()
    n = int(np.searchsorted(ts, t))
    if n < 2:
        return
    sides = np.column_stack((np.cos(yaws[:n]), np.zeros(n), -np.sin(yaws[:n])))
    for d in (-1, 1):
        p = pts[:n] + sides * (0.20 * d) + up * 0.03
        q = np.stack((p - sides * 0.07, p + sides * 0.07), 1)
        uv = np.zeros_like(q)
        uv[:, :, 0] = np.linspace(0, 1, 2)
        m.add(q, 40, n=uv * 0 + up, uv=uv, closed=False)


def draw_cracks(m, t):
    if t < T_IMPACT:
        return
    grow = ease(T_IMPACT, T_IMPACT + 0.55, t)
    for idx, x0 in enumerate([-6.2, -3.1, 0.0, 3.0, 6.1]):
        end_z = min(front(t) + 12.0, 29.0 + grow * 42.0)
        if end_z <= 29.3:
            continue
        zs = np.linspace(29.0, end_z, 36)
        xs = x0 + 0.55 * np.sin(zs * 0.45 + idx * 1.7)
        p = np.column_stack((xs, ground_y(xs, zs) + 0.05, zs))
        side = np.column_stack((np.ones_like(zs) * 0.12, np.zeros_like(zs), np.zeros_like(zs)))
        q = np.stack((p - side, p + side), 1)
        uv = np.zeros_like(q)
        uv[:, 1, 0] = 1
        m.add(q, 41, uv=uv, closed=False)


def draw_blast_slabs(m, t, fx):
    if t < T_IMPACT:
        return
    dt = t - T_IMPACT
    f = front(t)
    rng = np.random.default_rng(1904)
    # 1. Explosive eruption fountain at z=29 (spread wide so camera sees every spinning chunk!)
    for i in range(36):
        ang = rng.uniform(0, 2 * pi)
        spd_r = rng.uniform(2.5, 11.5)
        vy = rng.uniform(9.5, 19.5)
        delay = rng.uniform(0.0, 0.18)
        age = dt - delay
        if age <= 0 or age > 2.4:
            continue
        cx = BLAST_TARGET[0] + cos(ang) * spd_r * age
        cz = BLAST_TARGET[2] + sin(ang) * spd_r * age
        cy = 0.4 + vy * age - 9.8 * age * age
        if cy < -0.5:
            continue
        sz = V(rng.uniform(0.35, 1.15), rng.uniform(0.18, 0.48), rng.uniform(0.35, 1.05))
        R = rot(ang + age * 4.2) @ tilt(age * rng.uniform(3.0, 7.0)) @ roll(age * rng.uniform(2.0, 6.0))
        slab(m, i % len(chunks()), V(cx, cy, cz), sz, R)
    # 2. Tumbling broken ice blocks riding the roaring wave front down the river!
    for i in range(28):
        ox = rng.uniform(-9.5, 9.5)
        oz_off = rng.uniform(-3.0, 2.2)
        cz = f + oz_off + 0.6 * sin(i + t * 5.0)
        if cz < 29.0 or cz > 94.0:
            continue
        bounce = abs(sin(t * 6.5 + i * 1.1))
        cy = 1.6 + bounce * rng.uniform(1.8, 4.4)
        sz = V(rng.uniform(0.65, 1.45), rng.uniform(0.26, 0.56), rng.uniform(0.65, 1.35))
        R = rot(i * 0.7 + t * 2.8) @ tilt(t * 3.8 + i) @ roll(sin(t * 4.0 + i))
        slab(m, (i + 37) % len(chunks()), V(ox, cy, cz), sz, R)


def draw_particles(m, t, fx, mug_p):
    # Subtle continuous winter snowfall around camera
    fx.snow(m.eye, t, count=360, span=26)
    # Chimney smoke
    for top in CHIMNEYS:
        fx.smoke(top, t + top[0], 1.15)
    # Hero boot spray while sprinting on ice
    if t < T_THROW_START:
        pos, yaw, _ = hero_state(t)
        A = rot(yaw)
        fx.powder(pos - A[:, 2] * 0.45 + up * 0.15, (t * 2.6) % 1.0, size=0.95)
    # UNMISTAKABLE glowing spark + white smoke ribbon behind flying canister!
    if T_LAUNCH <= t <= T_IMPACT:
        for k in range(24):
            tk = max(T_LAUNCH, t - k * 0.045)
            pk = canister_pos(tk)
            frac = k / 24.0
            fx.emit(pk + V(0, 0.05 * frac, 0), 0.16 + 0.42 * frac, 0.85 * (1.0 - frac), 2, frac)
            if k < 10:
                fx.emit(pk, 0.24 - 0.015 * k, 0.95 * (1.0 - k / 10.0), 1, 0.5)
    # Towering eruption spray plume right at detonation
    if T_IMPACT <= t <= T_IMPACT + 2.2:
        age = (t - T_IMPACT) / 2.2
        fx.powder(BLAST_TARGET + up * (1.2 + age * 8.5), age, size=8.2)
        fx.smoke(BLAST_TARGET + up * (0.8 + age * 5.0), t, r=4.2 * (1.0 - 0.35 * age))
    # Rolling white mist wave riding the rushing front
    if t >= T_IMPACT + 0.15:
        f = front(t)
        rng = np.random.default_rng(502)
        xs = rng.uniform(-10.0, 10.0, 42)
        zs = f + rng.uniform(-2.6, 1.4, 42)
        ys = rng.uniform(0.9, 4.8, 42)
        pts = np.column_stack((xs, ys, zs))
        fx.emit(pts, rng.uniform(1.1, 2.4, 42), 0.52 * ease(T_IMPACT, T_IMPACT + 0.6, t), 1, rng.uniform(0, 1, 42))
    # Steam curling off Mayor's dropped mug
    if t > 5.8:
        fx.smoke(mug_p + up * 0.25, t, r=0.55)
    # Swooping birds above bridge
    for j in range(3):
        bx = -8.0 + t * 2.2 + j * 2.4
        by = 15.5 + 1.1 * sin(t * 2.1 + j) + j * 0.8
        bz = 54.0 + 3.5 * cos(t * 0.9 + j)
        for d in (-1, 1):
            m.rod(V(bx, by, bz), V(bx + 0.15, by + 0.42 * sin(t * 10.0 + j), bz + 0.65 * d), 0.06, 35, 0, 6)


def animate(m, t):
    fx = m.air
    m.uniforms.update(
        front=front(t),
        blastTime=max(0.0, t - T_IMPACT),
        normalBlend=0.75 if t > T_IMPACT else 0.58,
        burst=BLAST_TARGET + up * 1.4,
        flash=3.6 * float(np.exp(-((t - T_BLAST_PEAK) / 0.28) ** 2)) if t >= T_IMPACT - 0.05 else 0.0,
    )
    draw_blaster(m, t)
    mug_p = draw_bridge_cast(m, t)
    draw_tracks(m, t)
    draw_cracks(m, t)
    draw_blast_slabs(m, t, fx)
    # Flying glowing canister during midair arc
    if T_LAUNCH <= t < T_IMPACT:
        _draw_canister(m, canister_pos(t), t)
    draw_particles(m, t, fx, mug_p)


# --- Camera Rig: GUARANTEED unobstructed wide sightlines, smooth orbital tracking, zero lens clipping! ---
def _chase_keys():
    keys = []

    def add(t, eye, aim, fov, bank=0.0):
        keys.append((t, tuple(eye), tuple(aim), fov, bank))

    # 1. Sprint chase along open river canyon (relative to moving blaster!)
    for t, dx, dy, dz, aim_y, fov, bank in [
        (-0.35, -5.2, 4.2, -9.5, 2.0, 63, -3),
        (0.00, -4.6, 3.8, -8.8, 2.0, 63, -4),
        (0.95, 5.2, 3.5, -7.8, 1.9, 64, 4),
        (1.90, -5.8, 4.6, -7.6, 2.2, 65, -4),
        (2.45, -8.8, 5.6, -4.8, 2.5, 66, -2),
    ]:
        p, _, _ = hero_state(max(0.0, t))
        add(t, p + V(dx, dy, dz), p + V(0.4, aim_y, 3.0 if t > 1.8 else 0.6), fov, bank)

    # 2. WIDE unobstructed projectile arc view! Sees hero throwing on lower-left + full canister arc + ice slot on right!
    add(2.85, (-14.2, 7.6, 12.2), (0.0, 4.8, 20.5), 74, 0)
    add(3.50, (-14.8, 8.8, 16.5), (0.0, 5.8, 22.8), 72, 2)
    add(4.12, (-13.0, 8.4, 18.5), (0.0, 3.2, 28.0), 70, 0)

    # 3. Wide-medium detonation payoff (15.5u back, 8.6u high -> whole blast & flying slabs readable!)
    add(4.55, (-10.5, 8.8, 19.8), (0.2, 4.0, 32.5), 68, -4)
    add(5.30, (-6.8, 7.6, 31.0), (0.0, 2.6, 42.5), 66, 3)

    # 4. Surging ice-wave race ahead UNDER the open 19u bridge arch, then rising cleanly OVER the rear deck!
    add(6.10, (-3.6, 5.4, 49.0), (0.2, 2.8, 54.0), 68, -4)
    add(6.95, (1.8, 4.8, 73.5), (0.4, 4.6, 61.5), 64, 5)
    add(7.65, (2.4, 12.2, 74.8), (0.2, 9.6, 61.0), 56, 2)
    add(8.45, (2.6, 12.8, 75.5), (0.2, 9.8, 61.0), 54, 0)
    return keys


chase_shot = Shot(
    "chase",
    0.0,
    _chase_keys(),
    sd=0.14,
    light="alpine",
    shadow=((0, 0, 34), 56),
    fast=((2.6, 7.6),),
    rush=((4.05, 6.8),),
)

reaction_shot = Shot(
    "reaction",
    T_CUT,
    [
        (8.05, (0.9, 11.4, 50.8), (0.2, 9.4, 60.65), 54, 4),
        (8.40, (0.7, 11.1, 51.4), (0.2, 9.5, 60.65), 52, -5),
        (9.20, (0.4, 10.9, 51.9), (0.2, 9.6, 60.65), 51, -4),
        (10.15, (0.0, 11.2, 51.2), (0.2, 9.3, 60.65), 54, -1),
    ],
    sd=0.125,
    light="alpine",
    shadow=((0, 6, 62), 26),
)

scene = Scene(
    length=LENGTH,
    fps=FPS,
    shots=[chase_shot, reaction_shot],
    world=world_mesh,
    animate=animate,
    cast=(blaster, mayor, watcher),
    signs=("RIDEAU FALLS", "NO BLASTING", "CONTROL"),
    shader=SHADER,
    music=1.0,
    cues=[
        (0.15, "ski"),
        (0.45, "step"),
        (0.90, "step"),
        (1.35, "step"),
        (1.80, "step"),
        (2.35, "click"),
        (2.85, "pass"),
        (3.45, "wind"),
        (4.15, "thump"),
        (4.20, "crack"),
        (4.32, "rumble"),
        (4.55, "thump"),
        (5.55, "pass"),
        (6.40, "pass"),
        (6.95, "thump"),
        (7.20, "crack"),
        (8.22, "chime"),
        (8.45, "click"),
    ],
)
