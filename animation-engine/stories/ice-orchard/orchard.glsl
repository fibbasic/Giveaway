void deform(inout vec3 p, inout vec3 n) {}

void paint(inout vec3 col, int k, vec3 p, vec3 n, float nl, float a, float grit) {
    float lit = 0.24 + 0.76 * smoothstep(-0.18, 0.65, nl);
    vec3 shade = mix(vec3(0.32, 0.36, 0.58), vec3(1.16, 1.06, 0.94), lit);

    // 80: Fresh glowing citrus orange peel (warm tangerine with subtle dimple texture)
    if (k == 80) {
        float dimp = 0.06 * sin(p.x * 38.0) * sin(p.y * 41.0 + p.z * 33.0);
        col = vec3(1.06, 0.42, 0.04) * (0.94 + dimp) * shade + 0.08 * grit;
        col += vec3(0.18, 0.06, 0.01) * smoothstep(0.35, 0.95, nl);
    }
    // 81: Frost-bitten frozen orange (pale icy rind with cold blue frost sheen)
    if (k == 81) {
        float rime = smoothstep(0.15, 0.85, n.y * 0.7 + 0.3 + grit);
        vec3 base = vec3(0.95, 0.39, 0.09);
        vec3 frost = vec3(0.76, 0.9, 1.05);
        col = mix(base, frost, 0.36 + 0.42 * rime) * shade + 0.07 * grit;
    }
    // 82: Deep citrus orchard foliage
    if (k == 82) {
        float leaf = 0.08 * sin(p.x * 11.0 + p.z * 9.0) * cos(p.y * 13.0);
        col = vec3(0.10, 0.30, 0.14) * (1.0 + leaf) * shade + 0.05 * grit;
    }
    // 83: Ice-armored orange shell on Milo's protected grove (sparkling cyan-white + warm inner glow)
    if (k == 83) {
        float rim = smoothstep(-0.2, 0.85, 1.0 - abs(dot(n, normalize(vec3(0.0, 0.4, 1.0)))));
        col = mix(vec3(0.62, 0.92, 1.16), vec3(1.55, 1.48, 1.25), 0.35 + 0.55 * rim);
        col += vec3(0.45, 0.25, 0.04) * smoothstep(0.1, 0.9, nl);
    }
    // 84: Frosted burlap orchard blanket tarp
    if (k == 84) {
        float weave = 0.06 * sin(p.x * 24.0) * cos(p.z * 24.0);
        vec3 warm_cloth = vec3(0.68, 0.56, 0.41) + weave;
        vec3 stiff_frost = vec3(0.72, 0.82, 0.96);
        float f = smoothstep(0.2, 0.85, n.y) * 0.72;
        col = mix(warm_cloth, stiff_frost, f) * shade + 0.05 * grit;
    }
    // 85: Dark soot-blackened cast iron smudge pot
    if (k == 85) {
        col = vec3(0.11, 0.12, 0.15) * mix(0.6, 1.35, lit) + 0.06 * grit;
    }
    // 86: Live smudge-pot flame / glowing hot embers (HDR bright amber-orange)
    if (k == 86) {
        col = mix(vec3(2.1, 0.62, 0.05), vec3(2.9, 2.05, 0.55), clamp(n.y * 0.6 + 0.4, 0.0, 1.0));
    }
    // 87: Misty sparkling water-ice sheen on Milo's protected canopy
    if (k == 87) {
        col = mix(vec3(0.32, 0.62, 0.82), vec3(1.18, 1.32, 1.48), smoothstep(-0.1, 0.85, nl)) + 0.12 * grit;
    }
}
