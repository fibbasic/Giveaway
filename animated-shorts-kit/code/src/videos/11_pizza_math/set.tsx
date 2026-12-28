// High-craft 3D set for 11_pizza_math reusing the animated-shorts-kit downtown street + crisp toon styling!
//   - Real kit world: <Set>, <Town tod={tod} />, <StreetClock>, <Car> (brick shops, awnings, ink outlines, cast shadows!)
//   - ZERO extra hemisphereLight/pointLight floodlights (eliminates bloom haze & blurry visuals!)
//   - ZERO additive light-beam planes or floating glowing motes
//   - Sidewalk Artisan Pizza Counter (0.68m high -> clear below chin) with crisp toon-shaded pizzas & overhead menu board!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '11_pizza_math/voice.mp3',
  bed: '11_pizza_math/bed.mp3',
};

export const useSetData = () => useMats();

type P = {
  d: Mats;
  f: number;
  st: Stage;
  cam: THREE.Vector3;
  vel: (THREE.Vector3 | null)[];
  tod: Tod;
};

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (a: number, b: number, t: number) => {
  const c = cl((t - a) / Math.max(1e-5, b - a));
  return c * c * (3 - 2 * c);
};
const backOut = (t: number) => {
  const c = cl(t);
  const k = 1.65;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};

// ---------- crisp procedural canvas textures (matched 1:1 to mesh aspect ratios) ----------
function makeMenuTex(mode: 'menu' | 'area' | 'math'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 360;
  const g = c.getContext('2d')!;

  g.fillStyle = '#1e2b26';
  g.fillRect(0, 0, c.width, c.height);

  // Subtle wood border matching 09_decoy_coffee style
  g.strokeStyle = '#6f4222';
  g.lineWidth = 22;
  g.strokeRect(11, 11, c.width - 22, c.height - 22);
  g.strokeStyle = '#e8b84a';
  g.lineWidth = 5;
  g.strokeRect(26, 26, c.width - 52, c.height - 52);

  g.textAlign = 'center';
  if (mode === 'menu') {
    g.fillStyle = '#f7ebd2';
    g.font = 'bold 42px "Arial Black", Impact, sans-serif';
    g.fillText('PIZZA MENU', 512, 82);

    g.strokeStyle = 'rgba(247,235,210,0.3)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(512, 108);
    g.lineTo(512, 316);
    g.stroke();

    // Left: TWO 12" = $18
    g.fillStyle = '#ff996e';
    g.font = 'bold 40px "Arial Black", Impact, sans-serif';
    g.fillText('TWO 12" PIES', 268, 162);
    g.fillStyle = '#ffffff';
    g.font = 'bold 84px "Arial Black", Impact, sans-serif';
    g.fillText('$18', 268, 256);
    g.fillStyle = '#ebd7bd';
    g.font = 'bold 28px Arial, sans-serif';
    g.fillText('226 SQ IN TOTAL', 268, 302);

    // Right: ONE 18" = $18
    g.fillStyle = '#5ee0a0';
    g.font = 'bold 40px "Arial Black", Impact, sans-serif';
    g.fillText('ONE 18" PIE', 756, 162);
    g.fillStyle = '#ffe56b';
    g.font = 'bold 84px "Arial Black", Impact, sans-serif';
    g.fillText('$18', 756, 256);
    g.fillStyle = '#a8f5c8';
    g.font = 'bold 28px Arial, sans-serif';
    g.fillText('254 SQ IN (+28 FREE!)', 756, 302);
  } else if (mode === 'area') {
    g.fillStyle = '#f7ebd2';
    g.font = 'bold 44px "Arial Black", Impact, sans-serif';
    g.fillText('PIZZA GROWS BY AREA', 512, 102);
    g.fillStyle = '#ffe252';
    g.font = 'bold 116px "Arial Black", Impact, sans-serif';
    g.fillText('A = π × r²', 512, 232);
    g.fillStyle = '#ff996e';
    g.font = 'bold 40px "Arial Black", Arial, sans-serif';
    g.fillText('NOT BY WIDTH!', 512, 306);
  } else {
    g.fillStyle = '#f7ebd2';
    g.font = 'bold 38px "Arial Black", Impact, sans-serif';
    g.fillText('THE AREA MATH', 512, 82);
    g.fillStyle = '#ff996e';
    g.font = 'bold 58px "Arial Black", Impact, sans-serif';
    g.fillText('2 × 12" = 226 in²', 268, 190);
    g.fillStyle = '#5ee0a0';
    g.font = 'bold 58px "Arial Black", Impact, sans-serif';
    g.fillText('1 × 18" = 254 in²', 756, 190);
    g.fillStyle = '#ffe552';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('+28 SQ IN  ≈  2 FREE SLICES', 512, 294);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeCounterFrontTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 180;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6f3822';
  g.fillRect(0, 0, 1024, 180);
  for (let x = 0; x < 1024; x += 48) {
    g.fillStyle = x % 96 === 0 ? '#7d4128' : '#63311d';
    g.fillRect(x, 14, 42, 152);
    g.fillStyle = '#3b1d12';
    g.fillRect(x + 42, 14, 6, 152);
  }
  g.fillStyle = '#d9a441';
  g.fillRect(0, 0, 1024, 14);
  g.fillStyle = '#331c12';
  g.fillRect(0, 162, 1024, 18);
  // Crisp enamel plaque matching 09_decoy_coffee
  g.fillStyle = '#1e2b26';
  g.fillRect(302, 36, 420, 108);
  g.strokeStyle = '#f2c15a';
  g.lineWidth = 8;
  g.strokeRect(302, 36, 420, 108);
  g.fillStyle = '#f7ebd2';
  g.font = 'bold 48px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('PIZZA STAND', 512, 108);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeBadgeTex(top: string, big: string, bg: string, fg = '#fff'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 140;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(6, 6, 308, 128);
  g.strokeStyle = '#241726';
  g.lineWidth = 10;
  g.strokeRect(6, 6, 308, 128);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.font = 'bold 28px "Arial Black", Arial, sans-serif';
  g.fillText(top, 160, 48);
  g.font = 'bold 58px "Arial Black", Impact, sans-serif';
  g.fillText(big, 160, 112);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeYesNoTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f7f58';
  g.fillRect(8, 10, 286, 140);
  g.strokeStyle = '#241726';
  g.lineWidth = 10;
  g.strokeRect(8, 10, 286, 140);
  g.fillStyle = '#c8432a';
  g.fillRect(346, 10, 286, 140);
  g.strokeStyle = '#241726';
  g.lineWidth = 10;
  g.strokeRect(346, 10, 286, 140);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.font = 'bold 70px "Arial Black", Impact, sans-serif';
  g.fillText('YES', 151, 106);
  g.fillText('NO', 489, 106);
  g.fillStyle = '#f7ebd2';
  g.font = 'bold 30px "Arial Black", Arial, sans-serif';
  g.fillText('OR', 320, 94);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makePizzaTopTex(pepperoniCount: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  // Crisp inked rim + golden crust
  g.fillStyle = '#241726';
  g.beginPath();
  g.arc(256, 256, 254, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#c98038';
  g.beginPath();
  g.arc(256, 256, 244, 0, Math.PI * 2);
  g.fill();
  // Rich tomato sauce rim
  g.fillStyle = '#b93126';
  g.beginPath();
  g.arc(256, 256, 210, 0, Math.PI * 2);
  g.fill();
  // Warm golden mozzarella (matte, non-blown!)
  g.fillStyle = '#eab848';
  g.beginPath();
  g.arc(256, 256, 198, 0, Math.PI * 2);
  g.fill();
  // Crisp pepperoni slices with ink rings
  for (let i = 0; i < pepperoniCount; i++) {
    const ang = (i / pepperoniCount) * Math.PI * 2 + (i % 2) * 0.35;
    const rad = i % 3 === 0 ? 56 : i % 3 === 1 ? 114 : 154;
    const px = 256 + Math.cos(ang) * rad;
    const py = 256 + Math.sin(ang) * rad;
    g.fillStyle = '#99241e';
    g.strokeStyle = '#241726';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(px, py, 24, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#c43a2e';
    g.beginPath();
    g.arc(px - 2, py - 2, 16, 0, Math.PI * 2);
    g.fill();
  }
  // Basil leaves
  for (let i = 0; i < 8; i++) {
    const ang = i * 2.4;
    const px = 256 + Math.cos(ang) * (42 + (i * 15) % 126);
    const py = 256 + Math.sin(ang) * (42 + (i * 23) % 126);
    g.fillStyle = '#2f7342';
    g.beginPath();
    g.ellipse(px, py, 12, 6, ang, 0, Math.PI * 2);
    g.fill();
  }
  // Crisp slice cut lines
  g.strokeStyle = 'rgba(36,23,38,0.52)';
  g.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4;
    g.beginPath();
    g.moveTo(256 - Math.cos(a) * 242, 256 - Math.sin(a) * 242);
    g.lineTo(256 + Math.cos(a) * 242, 256 + Math.sin(a) * 242);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ---------- Crisp Kit-Style 3D Pizza Disc (zero emissive bloom!) ----------
const PizzaDisc: React.FC<{
  position: [number, number, number];
  radius: number;
  height?: number;
  crustMat: THREE.MeshToonMaterial;
  panMat: THREE.MeshToonMaterial;
  topTex: THREE.CanvasTexture;
  rotation?: [number, number, number];
}> = ({position, radius, height = 0.046, crustMat, panMat, topTex, rotation = [0, 0, 0]}) => (
  <group position={position} rotation={rotation}>
    {/* Thin brushed steel pizza tray beneath pie */}
    <mesh position={[0, -height / 2 - 0.008, 0]} castShadow receiveShadow material={panMat}>
      <cylinderGeometry args={[radius * 1.06, radius * 1.02, 0.016, 28]} />
    </mesh>
    {/* Baked crust body */}
    <mesh castShadow receiveShadow material={crustMat}>
      <cylinderGeometry args={[radius, radius * 1.01, height, 28]} />
    </mesh>
    {/* Crisp top surface */}
    <mesh position={[0, height / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius * 0.99, 28]} />
      <meshToonMaterial map={topTex} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const t = f / 30;

  const mats = useMemo(
    () => ({
      wood: lookToon({color: '#6f3822'}),
      trim: lookToon({color: '#3b2618'}),
      marble: lookToon({color: '#ebe0cc'}),
      crust: lookToon({color: '#c98038'}),
      pan: lookToon({color: '#7a8088'}, 0.6),
      cheese: lookToon({color: '#e6b242'}),
      goldRing: lookToon({color: '#f0b829'}),
      pep: lookToon({color: '#a8261e'}),
      box: lookToon({color: '#d9c9ad'}),
      boxRed: lookToon({color: '#b8372a'}),
    }),
    []
  );

  const tex = useMemo(
    () => ({
      menuFull: makeMenuTex('menu'),
      menuArea: makeMenuTex('area'),
      menuMath: makeMenuTex('math'),
      counterFront: makeCounterFrontTex(),
      badge226: makeBadgeTex('TWO 12" PIES', '226 in²', '#c8432a'),
      badge254: makeBadgeTex('ONE 18" PIE', '254 in²', '#2f7f58'),
      badgeDiff: makeBadgeTex('EXTRA PIZZA', '+28 in²', '#e8a825', '#241726'),
      yesNo: makeYesNoTex(),
      pie12: makePizzaTopTex(10),
      pie18: makePizzaTopTex(16),
    }),
    []
  );

  // Story choreography on the overhead board + crisp pizzas on the sidewalk stand!
  const menuTex = t >= 9.66 && t < 12.69 ? tex.menuArea : t >= 12.69 && t < 24.42 ? tex.menuMath : tex.menuFull;

  const show12Badge = t >= 12.69 && t < 19.30;
  const pop12Badge = show12Badge ? backOut((t - 12.69) / 0.28) : 0;
  const show18Badge = t >= 16.40 && t < 19.30;
  const pop18Badge = show18Badge ? backOut((t - 16.40) / 0.28) : 0;

  // Smoothly slide the two 12" pizzas onto the 18" pizza at center (19.30..24.42s), then back for Frame-1 loop!
  const toStack = ease(19.30, 20.0, t) * (1 - ease(24.25, 24.65, t));
  const showDiff = t >= 19.30 && t < 24.42;
  const diffPop = showDiff ? backOut((t - 19.30) / 0.30) : 0;
  const showSlices = t >= 21.68 && t < 24.42;
  const slicePop = showSlices ? backOut((t - 21.68) / 0.34) : 0;
  const showYesNo = t >= 25.60 && t < 27.30;
  const yesPop = showYesNo ? backOut((t - 25.60) / 0.22) : 0;

  // Exact 1:1.5 radius ratio (r=0.28 vs r=0.42) with clean non-overlapping gaps before slide
  const p12ax = -0.98 * (1 - toStack) + -0.11 * toStack;
  const p12ay = 0.72 + toStack * 0.068;
  const p12bx = -0.34 * (1 - toStack) + 0.11 * toStack;
  const p12by = 0.72 + toStack * 0.118;
  const p18x = 0.68 * (1 - toStack);
  const p18y = 0.72;

  return (
    <>
      {/* Real animated-shorts-kit 1930s downtown street world (sharp shadows, awnings, shops, sky, ink outlines!) */}
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {/* ---- Sidewalk Pizza Stand Counter (matches COUNTER_SOLID: x=-1.80..1.80, y=0..0.68, z=6.30..7.20) ---- */}
      <group position={[0, 0, 6.75]}>
        <mesh position={[0, 0.31, 0]} castShadow receiveShadow material={mats.wood}>
          <boxGeometry args={[3.56, 0.62, 0.86]} />
        </mesh>
        <mesh position={[0, 0.31, 0.435]}>
          <planeGeometry args={[3.52, 0.62]} />
          <meshBasicMaterial map={tex.counterFront} />
        </mesh>
        {/* Warm matte marble top slab (top sits at y = 0.68 -> clean below chef's chin at y = 0.84!) */}
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow material={mats.marble}>
          <boxGeometry args={[3.66, 0.06, 0.94]} />
        </mesh>
        {/* Small stacked pizza boxes tucked neatly on the far corner behind the 18" pie */}
        <mesh position={[1.48, 0.72, -0.22]} castShadow receiveShadow material={mats.box}>
          <boxGeometry args={[0.42, 0.06, 0.42]} />
        </mesh>
        <mesh position={[1.49, 0.78, -0.22]} castShadow receiveShadow material={mats.boxRed}>
          <boxGeometry args={[0.42, 0.06, 0.42]} />
        </mesh>
      </group>

      {/* ---- Overhead Menu / Proof Board (matches MENU_SOLID: y=2.00..3.30, z=5.65) ---- */}
      <group position={[0, 2.65, 5.65]}>
        <mesh position={[-1.78, -1.32, -0.02]} material={mats.trim}>
          <boxGeometry args={[0.08, 2.65, 0.08]} />
        </mesh>
        <mesh position={[1.78, -1.32, -0.02]} material={mats.trim}>
          <boxGeometry args={[0.08, 2.65, 0.08]} />
        </mesh>
        <mesh castShadow material={mats.trim}>
          <boxGeometry args={[3.86, 1.32, 0.14]} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[3.72, 1.28]} />
          <meshBasicMaterial map={menuTex} />
        </mesh>
      </group>

      {/* ---- Crisp Toon-Shaded Pizzas (exact 1:1.5 radius ratio!) ---- */}
      <PizzaDisc
        position={[p12ax, p12ay, 6.75]}
        radius={0.28}
        crustMat={mats.crust}
        panMat={mats.pan}
        topTex={tex.pie12}
      />
      <PizzaDisc
        position={[p12bx, p12by, 6.75]}
        radius={0.28}
        crustMat={mats.crust}
        panMat={mats.pan}
        topTex={tex.pie12}
      />
      <PizzaDisc
        position={[p18x, p18y, 6.75]}
        radius={0.42}
        height={0.052}
        crustMat={mats.crust}
        panMat={mats.pan}
        topTex={tex.pie18}
      />

      {/* ---- Crisp Area Badges ---- */}
      {show12Badge && pop12Badge > 0.02 && (
        <mesh position={[-0.66, 1.06, 6.82]} scale={[pop12Badge * 0.78, pop12Badge * 0.34, 1]} renderOrder={4}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.badge226} />
        </mesh>
      )}
      {show18Badge && pop18Badge > 0.02 && (
        <mesh position={[0.68, 1.09, 6.82]} scale={[pop18Badge * 0.80, pop18Badge * 0.35, 1]} renderOrder={4}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.badge254} />
        </mesh>
      )}

      {/* ---- Solid Gold +28 in² Outer Rim Ring (no bloom wash!) ---- */}
      {showDiff && diffPop > 0.02 && (
        <group position={[0, 0.742, 6.75]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats.goldRing}>
            <ringGeometry args={[0.39, 0.49, 32]} />
          </mesh>
          {!showSlices && (
            <mesh position={[0, 0.42, 0.2]} scale={[diffPop * 0.86, diffPop * 0.38, 1]} renderOrder={4}>
              <planeGeometry args={[1, 1]} />
              <meshBasicMaterial map={tex.badgeDiff} />
            </mesh>
          )}
        </group>
      )}

      {/* ---- Two Crisp Bonus Pepperoni Slices (gentle natural hover, no frantic spin!) ---- */}
      {showSlices && slicePop > 0.02 && (
        <group position={[0, 1.12, 6.75]}>
          {[-0.56, 0.56].map((sx, i) => (
            <group
              key={i}
              position={[sx, Math.sin(t * 2.2 + i * 1.8) * 0.03, 0]}
              rotation={[0.68, (i === 0 ? 0.2 : -0.2) + Math.sin(t * 1.4 + i) * 0.14, 0]}
              scale={slicePop * 0.82}
            >
              <mesh position={[0, 0, 0.24]} rotation={[0, 0, Math.PI / 2]} castShadow material={mats.crust}>
                <capsuleGeometry args={[0.052, 0.34, 4, 8]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 1.0, 0.16]} castShadow material={mats.cheese}>
                <cylinderGeometry args={[0.0, 0.26, 0.50, 3]} />
              </mesh>
              {[[-0.06, 0.12], [0.07, 0.11], [0.0, -0.02]].map(([px, pz], j) => (
                <mesh key={j} position={[px, 0.036, pz]} rotation={[-Math.PI / 2, 0, 0]} material={mats.pep}>
                  <circleGeometry args={[0.05, 12]} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )}

      {/* ---- Clean YES | OR | NO Banner ---- */}
      {showYesNo && yesPop > 0.02 && (
        <mesh position={[0, 1.88, 6.88]} scale={[yesPop * 1.56, yesPop * 0.39, 1]} renderOrder={4}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.yesNo} />
        </mesh>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
