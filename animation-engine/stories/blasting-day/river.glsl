uniform float front;
uniform float blastTime;

float waveHeight(vec2 p) {
    float z = p.y;
    float x = p.x;
    float inRiver = 1.0 - smoothstep(10.0, 12.8, abs(x));
    float behind = 1.0 - smoothstep(front - 1.2, front + 1.4, z);
    float pastStart = smoothstep(26.5, 29.5, z);
    float surge = smoothstep(0.0, 0.45, blastTime);
    float curl = 2.65 * exp(-sq((z - front + 1.6) / 3.2));
    float chop = 0.62 * sin(0.65 * x + 0.55 * z + tm * 4.2) + 0.34 * cos(1.35 * x - 0.9 * z + tm * 6.0);
    float body = (1.55 + chop) * behind * pastStart;
    return inRiver * surge * (curl * pastStart + body);
}

void deform(inout vec3 P, inout vec3 N) {
    if (blastTime > 0.0 && P.z > 25.0 && P.z < 96.0 && abs(P.x) < 13.5) {
        float h = waveHeight(P.xz);
        P.y += h;
        vec2 d = vec2(0.18, 0.0);
        float hx = waveHeight(P.xz + d) - waveHeight(P.xz - d);
        float hz = waveHeight(P.xz + d.yx) - waveHeight(P.xz - d.yx);
        N = normalize(N + vec3(-hx, 0.0, -hz) / 0.36);
    }
}

void paint(inout vec3 col, int k, vec3 P, vec3 n, float nl, float a, float grit) {
    if (k == 20 && abs(P.x) < 12.4 && P.z > -18.0 && P.z < 106.0) {
        float edgeIce = smoothstep(9.6, 12.4, abs(P.x));
        // Glossy pale-cyan frozen river ice in the open canyon center
        vec3 iceBase = mix(vec3(0.32, 0.56, 0.80), vec3(0.76, 0.91, 1.00), smoothstep(-0.2, 0.7, nl));
        float streak = smoothstep(0.45, 0.78, noise(vec2(P.x * 0.14, P.z * 0.045)));
        iceBase = mix(iceBase, vec3(0.90, 0.96, 1.04), streak * 0.42);
        // Dark churning river water + bright white foam behind the blast front
        if (blastTime > 0.0 && P.z > 26.8 && P.z < front + 1.8) {
            float wake = smoothstep(front + 1.6, front - 1.2, P.z);
            float foam = smoothstep(front - 4.8, front - 0.3, P.z) * smoothstep(front + 1.6, front - 0.4, P.z);
            vec3 water = mix(vec3(0.05, 0.22, 0.42), vec3(0.14, 0.50, 0.72), a + 0.2 * sin(P.z * 0.9 - tm * 6.0));
            iceBase = mix(iceBase, water, wake * 0.88);
            iceBase = mix(iceBase, vec3(0.98, 1.02, 1.08), foam * 0.85);
        }
        col = mix(iceBase, col, edgeIce);
    }
    // Pre-cut glowing "key" slot across the river at z = 29
    if (k == 20 && abs(P.z - 29.0) < 0.75 && abs(P.x) < 8.4) {
        float slot = 1.0 - smoothstep(0.32, 0.72, abs(P.z - 29.0));
        vec3 darkCut = vec3(0.07, 0.25, 0.48) + vec3(0.12, 0.34, 0.55) * (0.5 + 0.5 * sin(tm * 5.0));
        col = mix(col, darkCut, slot * 0.92);
    }
}
