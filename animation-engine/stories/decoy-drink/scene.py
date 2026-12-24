"""He Paid Extra for the Small Drink — Full 40s 8-beat ModernGL Short (NoCodeHack animation-engine)."""

from math import cos, pi, sin
import numpy as np
from engine.scene import Scene
from engine.camera import Shot
from engine.animation import gesture, turn
from engine.characters import CharacterSpec, pose
from engine.characters.presets import baker, owner, pip
from engine.core import V, ease, eye3, roll, rot, tilt
from engine.environments import bank, house, lantern, pine, terrain

# Recurring fedora host adapted onto NoCodeHack's full-expression toon rig.
goldman = CharacterSpec(
    "Goldman",
    style="plain",
    skin="#f7e4d2",
    body="#3d4a66",
    clothes="#f4ead6",
    hair="#3a2a22",
    hat="#6b5240",
    cheek="#ed8076",
    eyes="#1c1420",
    mouth="#271425",
    ratio=1.06,
    band=(1.02, 1.10),
    expression="smile",
)


def fedora(m, head, H):
    """Signature brown fedora + dark band so viewers recognize the recurring host in Frame 1."""
    base = head + H @ V(0, 0.34, 0)
    m.ball(base, (0.72, 0.055, 0.66), 44, 0.25, H, 18, 8)
    m.shape(base + H @ V(0, 0.05, 0), [0.46, 0.44], [0.0, 0.09], 35, 0, H, 18)
    m.shape(base + H @ V(0, 0.13, 0), [0.43, 0.38, 0.28, 0.05], [0.0, 0.2, 0.34, 0.36], 44, 0, H, 18)


def cup(m, pos, radius, height, body_k=32, lid_k=48, R=eye3):
    """High-contrast café cup (tapered body + rim + lid + straw)."""
    m.shape(pos, [radius * 0.72, radius, radius * 1.04], [0.0, height * 0.88, height], body_k, 0, R, 16)
    m.shape(
        pos + R @ V(0, height * 0.94, 0),
        [radius * 1.1, radius * 1.1, radius * 0.2],
        [0.0, height * 0.1, height * 0.13],
        lid_k,
        0,
        R,
        16,
    )
    m.rod(
        pos + R @ V(0, height, 0),
        pos + R @ V(0.08 * radius, height + 0.34 * height, 0),
        max(0.02, radius * 0.08),
        31,
        0,
        8,
    )


def world(m):
    axis = np.linspace(-55, 55, 70)
    terrain(m, axis, axis, lambda x, z: np.maximum(-z - 7.5, 0) * 0.14)

    # Cozy café street storefront (`house(shop=True)` renders awning + sign slot 51 = "DECOY CAFE")
    house(m, V(0, 0, -7.8), w=6.8, h=6.4, c=0.35, shop=True)

    # Framing pines & soft snowbanks tucked behind the café plaza
    for i, (x, z, h) in enumerate([(-8.8, -5.2, 6.2), (-6.6, -2.6, 5.0), (6.6, -2.8, 5.6), (9.0, -5.4, 6.8)]):
        pine(m, V(x, 0, z), h, i)
        bank(m, V(x, 0.02, z), (1.7, 0.55, 1.3))

    # Warm flanking café lanterns
    for lx in (-3.85, 3.85):
        lantern(m, V(lx, 2.35, -0.35))
        m.rod(V(lx, 0, -0.35), V(lx, 2.35, -0.35), 0.06, 35, 0, 8)

    # Clean wooden sidewalk café counter with cream top & navy front panels
    m.box(V(0, 0.52, -0.35), (6.5, 1.04, 1.05), 44, 0.35)
    m.box(V(0, 1.07, -0.35), (6.75, 0.1, 1.24), 31, 0.0)
    for sx in (-2.4, 0.0, 2.4):
        m.box(V(sx, 0.52, 0.19), (1.6, 0.72, 0.05), 35, 0.0)

    # Two crisp elevated price signs behind counter (slot 37 = "$3", slot 50 = "$5 MEGA")
    m.rod(V(-1.28, 1.08, -0.78), V(-1.28, 2.68, -0.78), 0.045, 35, 0, 8)
    m.box(V(-1.28, 2.86, -0.76), (0.1, 0.72, 1.95), 37, 0.0, rot(pi / 2))
    m.box(V(-1.28, 2.86, -0.82), (2.08, 0.84, 0.08), 48, 0.0)

    m.rod(V(1.28, 1.08, -0.78), V(1.28, 2.68, -0.78), 0.045, 35, 0, 8)
    m.box(V(1.28, 2.86, -0.76), (2.15, 0.72, 0.1), 50, 0.0)
    m.box(V(1.28, 2.86, -0.82), (2.28, 0.84, 0.08), 48, 0.0)


def fake_door_metaphor(m, t):
    """Beat 7 visual analogy: locked red fake door ($4.50 decoy) vs glowing gold open gate ($5)."""
    slide = ease(28.5, 29.4, t)
    y_off = -3.2 * (1.0 - slide)

    # Left: red locked FAKE DOOR with steel cross-bars + brass padlock
    dx, dz = -1.18, 0.35
    m.box(V(dx, 1.45 + y_off, dz), (1.32, 2.85, 0.18), 35, 0.0)
    m.box(V(dx, 1.45 + y_off, dz + 0.07), (1.08, 2.58, 0.12), 32, 0.0)
    # Crossed lock bars
    m.box(V(dx, 1.55 + y_off, dz + 0.16), (1.28, 0.15, 0.09), 35, 0.0, roll(0.55))
    m.box(V(dx, 1.55 + y_off, dz + 0.16), (1.28, 0.15, 0.09), 35, 0.0, roll(-0.55))
    # Giant brass padlock in center
    m.box(V(dx, 1.32 + y_off, dz + 0.25), (0.4, 0.36, 0.13), 48, 0.0)
    m.shape(V(dx, 1.56 + y_off, dz + 0.25), [0.13, 0.13], [0.0, 0.19], 35, 0, eye3, 12)

    # Right: bright glowing gold GATE frame guiding you straight inside
    gx, gz = 1.18, 0.35
    m.box(V(gx - 0.65, 1.45 + y_off, gz), (0.22, 2.9, 0.24), 48, 0.0)
    m.box(V(gx + 0.65, 1.45 + y_off, gz), (0.22, 2.9, 0.24), 48, 0.0)
    m.box(V(gx, 2.85 + y_off, gz), (1.56, 0.28, 0.26), 48, 0.0)
    m.box(V(gx, 1.45 + y_off, gz - 0.05), (1.12, 2.6, 0.08), 46, 0.0)


def animate(m, t):
    # Subtle warm flash hits on key visual punchlines
    if 24.48 <= t <= 24.92:
        u = (t - 24.48) / 0.44
        m.uniforms["flash"] = 0.26 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(1.06, 1.72, 1.3)
    elif 28.5 <= t <= 28.82:
        u = (t - 28.5) / 0.32
        m.uniforms["flash"] = 0.2 * (1.0 - u) ** 2
        m.uniforms["burst"] = V(0.0, 1.8, 0.8)
    else:
        m.uniforms["flash"] = 0.0

    # Keep the counter cups visible for beats 1-6 & 8 (cleared cleanly on beat 7 metaphor)
    if not (28.5 <= t < 35.0):
        # Middle decoy $4.50 navy cup slides right toward $5 on beat 5 ("decoy")
        decoy_x = -0.04 + 0.62 * ease(16.9, 18.4, t) if 16.5 <= t < 28.5 else -0.04
        cup(m, V(decoy_x, 1.12, -0.22), 0.24, 0.82, body_k=35, lid_k=31)
        # Resting tiny $3 cup on left when host isn't holding it
        if 12.2 <= t < 22.8:
            cup(m, V(-1.25, 1.12, -0.22), 0.17, 0.48, body_k=31, lid_k=32)
        # Towering giant $5 red cup placed cleanly between/beside characters
        if t < 12.2 or t >= 35.0:
            cup(m, V(0.76, 1.12, -0.18), 0.36, 1.28, body_k=32, lid_k=48)

    if t < 7.8:
        # BEATS 1–2 (HOOK + STAKES): Goldman skips the giant $5 cup and holds up the tiny $3 cup.
        face = "blink" if 2.05 < t < 2.2 else "determined" if t < 1.3 else "smile"
        grab = gesture(t, 0.35, 7.6)
        small_hand = V(-0.62, 1.44 + 0.14 * ease(0.35, 1.4, t), 1.35)
        h, H = pose(
            m,
            t,
            goldman,
            V(-1.05, 0, 1.15),
            yaw=0.2,
            turn=turn(t, 0.3, 2.2, -0.22, 0.14),
            nod=0.06 * sin(t * 3.0) - 0.12 * grab,
            hands=[None, small_hand],
            expression=face,
            id="goldman",
        )
        fedora(m, h, H)
        cup(m, small_hand + V(0.0, -0.1, 0.08), 0.17, 0.48, body_k=31, lid_k=32, R=roll(-0.08))
        pose(
            m,
            t,
            owner,
            V(1.42, 0, 1.22),
            yaw=-0.34,
            turn=turn(t, 1.0, 5.2, -0.35, 0.08),
            nod=0.05 * sin(t * 2.5),
            expression="smile",
            id="rival",
        )
        m.air.breath(h, H, t)

    elif t < 12.2:
        # BEAT 3 (DOUBT): Pip enters laughing and pointing at the tiny $3 cup!
        small_hand = V(-0.62, 1.54, 1.35)
        h, H = pose(
            m,
            t,
            goldman,
            V(-1.08, 0, 1.15),
            yaw=0.28,
            turn=turn(t, 8.0, 10.6, 0.1, 0.32),
            nod=0.04 * sin(t * 2.6),
            hands=[None, small_hand],
            expression="squint" if 9.0 < t < 11.4 else "smile",
            id="goldman",
        )
        fedora(m, h, H)
        cup(m, small_hand + V(0.0, -0.1, 0.08), 0.17, 0.48, body_k=31, lid_k=32, R=roll(-0.08))
        pose(
            m,
            t,
            pip,
            V(1.08, 0, 1.18),
            yaw=-0.34,
            turn=turn(t, 8.2, 10.4, -0.1, -0.4),
            nod=0.09 * sin(t * 8.0),
            hands=[V(0.32, 1.52 + 0.08 * sin(t * 7.0), 1.32), None],
            expression="smile" if t < 10.6 else "surprised",
            id="pip",
        )
        m.air.breath(h, H, t)

    elif t < 16.5:
        # BEAT 4 (RIVAL): Slick rival struts center-right hugging a giant $5 cup proudly!
        hug_hand_l = V(0.18, 1.52, 1.48)
        hug_hand_r = V(0.95, 1.52, 1.48)
        rh, rH = pose(
            m,
            t,
            owner,
            V(0.56, 0, 1.15),
            yaw=-0.08,
            turn=turn(t, 12.6, 15.2, -0.2, 0.18),
            nod=0.07 * sin(t * 3.0),
            hands=[hug_hand_l, hug_hand_r],
            expression="smile",
            id="rival",
        )
        cup(m, V(0.56, 1.16, 1.54), 0.34, 1.12, body_k=32, lid_k=48)
        m.air.breath(rh, rH, t)

    elif t < 22.8:
        # BEAT 5 (DECOY ESCALATION): Baker stands cleanly inside left margin & unobstructed
        # (passes rim check!), sliding the $4.50 decoy beside $5 while rival stacks 3 giant cups.
        bh, bH = pose(
            m,
            t,
            baker,
            V(-1.08, 0, 1.18),
            yaw=0.42,
            turn=turn(t, 16.8, 19.5, 0.25, 0.02),
            nod=0.06 * sin(t * 2.8),
            hands=[None, V(-0.34, 1.42, 1.08)],
            expression="smile",
            id="baker",
        )
        # Giant cup waiting beside decoy until rival stacks all three
        cup(m, V(1.32, 1.12, -0.18), 0.34, 1.12, body_k=32, lid_k=48)
        stack_k = ease(18.0, 19.8, t)
        n_cups = 1 + int(stack_k * 2.01)
        pose(
            m,
            t,
            owner,
            V(1.06, 0, 1.18),
            yaw=-0.22,
            turn=turn(t, 18.0, 21.8, -0.26, 0.06),
            nod=0.06 * sin(t * 2.4),
            hands=[V(0.56, 1.42, 1.52), V(1.56, 1.42, 1.52)],
            expression="smile",
            id="rival",
        )
        for idx in range(n_cups):
            cup(m, V(1.06, 1.14 + idx * 0.54, 1.58), 0.26, 0.62, body_k=32, lid_k=48)
        m.air.breath(bh, bH, t)

    elif t < 28.5:
        # BEAT 6 (REVERSAL / SPILL): Stack wobbles, tips, coins explode on "Coins", 3 fallen cups!
        st = t - 22.8
        tip_k = ease(0.55, 1.65, st)
        fall_k = ease(1.55, 2.5, st)
        burst_t = t - 24.48

        r_face = "surprised" if t >= 23.4 else "smile"
        pose(
            m,
            t,
            owner,
            V(1.06, 0, 1.12),
            yaw=-0.22,
            turn=turn(t, 23.2, 25.0, -0.12, 0.28),
            lean=0.14 * tip_k - 0.18 * fall_k,
            bank=0.12 * sin(st * 18.0) * tip_k * (1.0 - fall_k),
            nod=-0.22 * fall_k,
            hands=[
                V(0.52, 1.38 + 0.15 * sin(st * 16.0) * tip_k, 1.55),
                V(1.54, 1.46 - 0.2 * fall_k, 1.52),
            ],
            expression=r_face,
            id="rival",
        )
        h_hand = V(-0.68, 1.48, 1.38)
        gh, gH = pose(
            m,
            t,
            goldman,
            V(-1.12, 0, 1.18),
            yaw=0.28,
            turn=turn(t, 23.0, 26.2, 0.18, 0.04),
            nod=0.06 * sin(t * 2.4),
            hands=[None, h_hand],
            expression="smile",
            id="goldman",
        )
        fedora(m, gh, gH)
        cup(m, h_hand + V(0.0, -0.1, 0.08), 0.17, 0.48, body_k=31, lid_k=32, R=roll(-0.08))

        if t < 24.35:
            wob = 0.08 * sin(st * 19.0) * tip_k
            for idx in range(3):
                ox = 1.06 + idx * 0.14 * tip_k + wob * (idx + 1)
                oy = 1.14 + idx * 0.54 - 0.04 * idx * tip_k
                oz = 1.58 + 0.05 * idx * tip_k
                R = roll(-(0.12 + 0.34 * tip_k) * (idx + 0.6)) @ tilt(0.1 * tip_k)
                cup(m, V(ox, oy, oz), 0.26, 0.62, body_k=32, lid_k=48, R=R)
        else:
            ft = min(1.0, (t - 24.35) / 0.85)
            drops = [
                (V(0.32, 0.24, 1.85), V(0.84, 1.18, 1.65), 1.35, 0.4),
                (V(1.24, 0.24, 2.05), V(1.06, 1.72, 1.6), -1.25, -0.6),
                (V(1.92, 0.24, 1.72), V(1.3, 2.24, 1.55), 1.52, 0.85),
            ]
            for target, start, rz, ry in drops:
                p = start * (1.0 - ft) + target * ft
                p[1] = max(0.22, p[1] + 0.55 * sin(ft * pi))
                R = rot(ry * ft) @ roll(rz * ft) @ tilt(0.55 * ft)
                cup(m, p, 0.26, 0.62, body_k=32, lid_k=48, R=R)

        if burst_t > 0:
            rng = np.random.default_rng(2026)
            for j in range(18):
                ang = rng.uniform(0, 2 * pi)
                spd = rng.uniform(0.9, 2.5)
                vy = rng.uniform(2.0, 4.4)
                px = 1.06 + cos(ang) * spd * burst_t
                pz = 1.65 + sin(ang) * spd * 0.6 * burst_t
                py = max(0.08, 1.6 + vy * burst_t - 4.9 * burst_t**2)
                m.ball(
                    V(px, py, pz),
                    (0.11, 0.032, 0.11),
                    48,
                    0.0,
                    rot(burst_t * 9.0 + j) @ tilt(burst_t * 12.0 + j * 0.5),
                    12,
                    8,
                )
            m.air.powder(V(1.06, 1.75, 1.62), burst_t * 1.4, 1.65)
        m.air.breath(gh, gH, t)

    elif t < 35.0:
        # BEAT 7 (EXPLANATION): Everyday analogy — locked red fake door vs open glowing gold $5 gate!
        fake_door_metaphor(m, t)
        gh, gH = pose(
            m,
            t,
            goldman,
            V(0.0, 0, 1.75),
            yaw=0.0,
            turn=turn(t, 29.0, 32.8, -0.35, 0.35),
            nod=0.06 * sin(t * 2.5),
            hands=[V(-0.62, 1.5, 1.9), V(0.62, 1.5, 1.9)],
            expression="determined",
            id="goldman",
        )
        fedora(m, gh, gH)
        m.air.breath(gh, gH, t)

    else:
        # BEAT 8 (CALLBACK / LOOP): Warm dawn mirror of Frame 1 — host raises his tiny $3 cup & grins!
        lift = ease(35.2, 36.8, t)
        hand = V(-0.38, 1.44 + 0.24 * lift, 1.45)
        gh, gH = pose(
            m,
            t,
            goldman,
            V(-0.42, 0, 1.25),
            yaw=0.08,
            turn=turn(t, 35.2, 38.8, -0.18, 0.08),
            nod=0.06 * sin(t * 3.0),
            hands=[None, hand],
            expression="blink" if 37.8 < t < 37.95 else "smile",
            id="goldman",
        )
        fedora(m, gh, gH)
        cup(m, hand + V(0.0, -0.1, 0.08), 0.19, 0.52, body_k=31, lid_k=32, R=roll(-0.08))
        m.air.breath(gh, gH, t)


shots = [
    Shot("hook", 0.0, [(0.0, (0.12, 2.45, 9.2), (0.12, 1.92, 0.0), 55), (4.3, (-0.1, 2.38, 8.8), (0.04, 1.9, 0.2), 54)], light="dawn", shadow=((0, 0, 0), 16), sd=0.25),
    Shot("stakes", 4.3, [(4.3, (-0.25, 2.48, 9.4), (0.1, 1.88, 0.0), 57), (7.8, (0.35, 2.4, 9.0), (0.12, 1.88, 0.2), 55)], light="dawn", shadow=((0, 0, 0), 16), sd=0.28),
    Shot("doubt", 7.8, [(7.8, (0.1, 2.25, 8.6), (0.0, 1.86, 0.6), 54), (12.2, (-0.18, 2.22, 8.2), (-0.06, 1.84, 0.72), 53)], light="dawn", shadow=((0, 0, 0), 16), sd=0.25),
    Shot("rival", 12.2, [(12.2, (0.52, 2.22, 7.9), (0.48, 1.88, 0.7), 53), (16.5, (0.32, 2.25, 8.1), (0.46, 1.86, 0.8), 53)], light="dawn", shadow=((0, 0, 0), 16), sd=0.26),
    Shot("decoy", 16.5, [(16.5, (-0.1, 2.4, 9.2), (-0.02, 1.85, 0.55), 56), (22.8, (0.2, 2.32, 8.8), (0.05, 1.82, 0.75), 55)], light="dusk", shadow=((0, 0, 0), 16), sd=0.26),
    Shot("spill", 22.8, [(22.8, (0.12, 2.38, 9.2), (0.05, 1.82, 0.75), 56), (24.0, (0.28, 2.15, 8.85), (0.16, 1.72, 1.05), 56), (25.2, (0.32, 2.25, 9.05), (0.18, 1.64, 1.15), 57, -2), (28.5, (0.14, 2.38, 9.35), (0.08, 1.7, 1.0), 56)], light="dusk", shadow=((0, 0, 0), 16), fast=((24.1, 25.5),), sd=0.22),
    Shot("explain", 28.5, [(28.5, (0.0, 2.22, 9.2), (0.0, 1.66, 0.7), 56), (35.0, (0.06, 2.28, 8.75), (0.0, 1.68, 0.8), 55)], light="alpine", shadow=((0, 0, 0), 16), sd=0.28),
    Shot("loop", 35.0, [(35.0, (-0.12, 2.28, 8.4), (-0.12, 1.86, 0.7), 54), (40.0, (-0.2, 2.22, 7.9), (-0.18, 1.84, 0.85), 52)], light="dawn", shadow=((0, 0, 0), 16), sd=0.25),
]

scene = Scene(
    length=40.0,
    fps=30,
    shots=shots,
    world=world,
    animate=animate,
    cast=(goldman, owner, pip, baker),
    signs=("$3", "$5 MEGA", "DECOY CAFE"),
    music=1,
    cues=[
        (0.35, "click"),
        (1.6, "chime"),
        (4.35, "pass"),
        (7.85, "click"),
        (8.6, "chime"),
        (12.25, "pass"),
        (13.2, "thump"),
        (16.55, "pass"),
        (17.4, "click"),
        (19.0, "click"),
        (19.8, "click"),
        (20.6, "chime"),
        (23.5, "crack"),
        (24.48, "thump"),
        (24.62, "pass"),
        (25.2, "chime"),
        (25.6, "click"),
        (26.1, "click"),
        (28.5, "thump"),
        (28.75, "pass"),
        (31.2, "chime"),
        (35.05, "pass"),
        (36.2, "chime"),
        (39.4, "click"),
    ],
)
