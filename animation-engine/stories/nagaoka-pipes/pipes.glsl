uniform float melt, stormLevel, rust, seep, nozzlePulse, sinkMelt;

float _boxMask(vec2 p, vec2 lo, vec2 hi, float blur){
    vec2 a = smoothstep(lo - blur, lo + blur, p);
    vec2 b = 1.0 - smoothstep(hi - blur, hi + blur, p);
    return a.x * a.y * b.x * b.y;
}

float _pipedRoad(vec3 p){
    return _boxMask(p.xz, vec2(-3.9, -4.0), vec2(3.9, 31.8), 0.75);
}

float _rivalRoad(vec3 p){
    return _boxMask(p.xz, vec2(-5.2, 34.0), vec2(5.2, 86.0), 1.4);
}

float _seepZone(vec3 p){
    float d = length(p.xz - vec2(-36.0, 14.0));
    return 1.0 - smoothstep(2.0, 4.4, d);
}

float _trenchPit(vec3 p){
    return _boxMask(p.xz, vec2(33.2, 4.0), vec2(38.8, 24.0), 0.85);
}

void deform(inout vec3 p, inout vec3 n){
    // Zone A: Imai's piped street melts flat as warm water sprays!
    float road = _pipedRoad(p);
    float ridge = sin(p.z * 0.55 + p.x * 1.1) * 0.14 + cos(p.z * 0.9 - p.x * 0.6) * 0.08;
    float preSnow = (0.34 + 0.18 * max(0.0, ridge)) * stormLevel;
    p.y += road * (preSnow * (1.0 - melt) - 0.14 * melt);

    // Zone A/B outer banks swell slightly during the storm
    float sideBank = smoothstep(4.2, 7.6, abs(p.x)) * (1.0 - smoothstep(14.0, 22.0, abs(p.x)))
                   * _boxMask(p.xz, vec2(-20.0, -6.0), vec2(20.0, 88.0), 1.8);
    p.y += sideBank * stormLevel * (0.85 + 0.35 * sin(p.z * 0.24));

    // Zone B: Rival's unpiped street piles up with heavy storm snowdrifts!
    float rival = _rivalRoad(p);
    float drift = 0.5 + 0.5 * sin(p.z * 0.28 + 0.6 * cos(p.x * 0.5));
    float curb = smoothstep(1.6, 4.8, abs(p.x));
    p.y += rival * stormLevel * (0.55 + 0.72 * drift + 0.85 * curb);

    // Zone C: Seep alley melts a smooth steaming depression around the crack
    float sz = _seepZone(p);
    p.y -= sz * 0.18;

    // Zone D: Cutaway earth trench stays recessed cleanly below the pipe deck
    float tr = _trenchPit(p);
    p.y -= tr * 0.06;

    // Perturb terrain normal subtly for wet melt ripples & drifting snowbanks
    float rip = 0.045 * sin(p.z * 3.8 + tm * 2.2) * road * melt;
    n = normalize(n + vec3(rip, 0.0, 0.03 * cos(p.z * 2.1) * stormLevel));
}

void paint(inout vec3 col, int k, vec3 p, vec3 n, float nl, float a, float grit){
    float road = _pipedRoad(p);
    float sz = _seepZone(p);
    float tr = _trenchPit(p);

    if(k == 20){
        // Dark wet cleared asphalt on Imai's street
        vec3 wetAsphalt = mix(vec3(0.11, 0.13, 0.18), vec3(0.19, 0.23, 0.30), a * 0.6 + 0.2);
        // Signature Nagaoka iron-oxide RUST ORANGE stain along melted nozzle tracks!
        float stripe = 0.5 + 0.5 * sin(p.x * 2.4 + 0.6 * sin(p.z * 0.85));
        float nozzleRun = exp(-sq((abs(p.x) - 0.15) * 0.75));
        vec3 rustCol = mix(vec3(0.58, 0.24, 0.08), vec3(0.84, 0.40, 0.12), sat(a * 0.8 + 0.25 * stripe));
        wetAsphalt = mix(wetAsphalt, rustCol, sat(rust * (0.48 + 0.44 * a + 0.22 * nozzleRun)));

        // Subtle shimmering meltwater ribbons down the road centerline
        float ripple = pow(sat(sin(p.z * 4.5 - tm * 6.0 + p.x * 3.0) * 0.5 + 0.5), 5.0);
        wetAsphalt += vec3(0.16, 0.24, 0.34) * ripple * melt * (0.45 + 0.55 * nozzlePulse);

        // Blend wet/rust road onto Zone A terrain
        float mRoad = road * sat(melt * 1.15);
        col = mix(col, wetAsphalt * (0.68 + 0.42 * sat(nl + 0.3)), mRoad);

        // Dark snowless asphalt edges peeking through even before full melt
        float preWet = road * _boxMask(p.xz, vec2(-1.6, -2.0), vec2(1.6, 22.0), 1.0) * (1.0 - melt) * 0.55;
        col = mix(col, wetAsphalt * 0.85, preWet);

        // Zone C: warm cyan bubbling groundwater puddle melting stone alley
        float pool = (1.0 - smoothstep(1.3, 2.7, length(p.xz - vec2(-36.0, 14.0)))) * sat(seep);
        vec3 cyanWater = mix(vec3(0.08, 0.42, 0.62), vec3(0.24, 0.82, 0.96), sat(0.45 + 0.5 * sin(length(p.xz - vec2(-36.0, 14.0)) * 6.0 - tm * 5.0)));
        col = mix(col, cyanWater, pool * 0.88);
        // Dark wet stone rim around the seep
        float rim = (1.0 - smoothstep(2.6, 4.1, length(p.xz - vec2(-36.0, 14.0)))) * (1.0 - pool);
        col = mix(col, vec3(0.22, 0.24, 0.30), rim * 0.72);

        // Zone D: rich dark layered cutaway earth around the pipe trench
        float earthRim = tr;
        vec3 earthCol = mix(vec3(0.22, 0.14, 0.09), vec3(0.36, 0.24, 0.14), sat(0.5 + 0.5 * sin(p.z * 1.3 + a * 3.0)));
        col = mix(col, earthCol * (0.72 + 0.35 * sat(nl + 0.35)), earthRim * 0.9);
    }

    // Warm glowing water jets & pipe beads (material k == 49)
    if(k == 49){
        float pulse = 0.65 + 0.35 * sin(p.z * 2.2 - tm * 9.0 + p.y * 3.0);
        col = mix(vec3(0.10, 0.58, 0.86), vec3(0.52, 0.96, 1.05), sat(pulse * 0.85 + 0.15 * grit));
        col += vec3(0.16, 0.42, 0.58) * (0.4 + 0.6 * nozzlePulse);
    }

    // Warm brass nozzles & valve highlights (k == 48)
    if(k == 48){
        col += vec3(0.24, 0.14, 0.02) * sat(nl + 0.4) * (0.35 + 0.65 * nozzlePulse);
    }
}
