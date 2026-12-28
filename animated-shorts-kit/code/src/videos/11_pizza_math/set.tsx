// High-craft dual-location 3D set for 11_pizza_math (built to hybrid NoCodeHack + animated-shorts-kit standard):
//   Location A (x =  0): Warm Brick Artisan Pizzeria — wood-fire pizza oven w/ live flames, hanging Edison shafts,
//                        glowing Frame-1 TWO 12" vs ONE 18" menu board, waist-height 0.62m marble counter,
//                        packed animated dining booths, Italian awning stripes, and drifting warm steam/flour motes!
//   Location B (x = 32): Midnight-Blue Blueprint Math Lab — glowing neon grid, dynamic AREA / 226 vs 254 board,
//                        volumetric cyan projector cones, animated 3D pizza overlap proof exposing pulsing +28 SQ IN ring,
//                        and two spinning glowing bonus slices!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {moodAt} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '11_pizza_math/voice.mp3',
  bed: '11_pizza_math/bed.mp3',
};

export const useSetData = () => null;

type P = {
  d: null;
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
  const k = 2.0;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---------- Canvas2D Procedural Textures (matched 1:1 to mesh aspect ratios!) ----------
function makeBrickWallTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#3b241d';
  g.fillRect(0, 0, 512, 512);
  const rows = 16;
  const bh = 512 / rows;
  const bw = 64;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2);
    for (let x = -bw; x < 512 + bw; x += bw) {
      const rnd = hash(r * 31 + x * 0.7);
      const R = Math.round(115 + rnd * 42);
      const G = Math.round(52 + rnd * 22);
      const B = Math.round(36 + rnd * 16);
      g.fillStyle = `rgb(${R},${G},${B})`;
      g.fillRect(x + off + 3, r * bh + 3, bw - 6, bh - 6);
    }
  }
  // Subtle dark top/bottom depth vignette
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, 'rgba(0,0,0,0.42)');
  gr.addColorStop(0.5, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,0.52)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function makeCheckerFloorTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const sz = 64;
  for (let y = 0; y < 512; y += sz) {
    for (let x = 0; x < 512; x += sz) {
      const dark = ((x / sz) + (y / sz)) % 2 === 0;
      g.fillStyle = dark ? '#38231c' : '#e6d3b3';
      g.fillRect(x, y, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 7);
  return tex;
}

function makeAwningTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const g = c.getContext('2d')!;
  const cols = ['#c92f2b', '#fff5e0', '#2b7a4b'];
  for (let x = 0; x < 512; x += 32) {
    g.fillStyle = cols[(x / 32) % 3];
    g.fillRect(x, 0, 32, 96);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function makePizzaMenuTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1c1514';
  g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = '#f2b84b';
  g.lineWidth = 12;
  g.strokeRect(10, 10, 1004, 236);
  g.textAlign = 'center';
  // Left side: TWO 12" = $18
  g.fillStyle = '#ff9268';
  g.font = 'bold 44px "Arial Black", Impact, sans-serif';
  g.fillText('TWO 12" PIES', 260, 88);
  g.fillStyle = '#ffffff';
  g.font = 'bold 78px "Arial Black", Impact, sans-serif';
  g.fillText('$18', 260, 178);
  g.fillStyle = '#d9c5b2';
  g.font = 'bold 26px Arial, sans-serif';
  g.fillText('226 SQ IN TOTAL', 260, 218);
  // Center VS divider
  g.fillStyle = '#f5c251';
  g.font = 'bold 52px "Arial Black", Impact, sans-serif';
  g.fillText('VS', 512, 146);
  // Right side: ONE 18" = $18
  g.fillStyle = '#5ee0a0';
  g.font = 'bold 44px "Arial Black", Impact, sans-serif';
  g.fillText('ONE 18" PIE', 764, 88);
  g.fillStyle = '#ffe56b';
  g.font = 'bold 78px "Arial Black", Impact, sans-serif';
  g.fillText('$18', 764, 178);
  g.fillStyle = '#9ef5c8';
  g.font = 'bold 26px Arial, sans-serif';
  g.fillText('254 SQ IN (+28 FREE!)', 764, 218);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCounterFrontTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 280;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5e2e1d';
  g.fillRect(0, 0, 1024, 280);
  for (let x = 0; x < 1024; x += 48) {
    g.fillStyle = x % 96 === 0 ? '#6e3823' : '#4f2617';
    g.fillRect(x, 14, 42, 252);
  }
  g.fillStyle = '#d9a441';
  g.fillRect(0, 0, 1024, 16);
  g.fillRect(0, 260, 1024, 20);
  g.fillStyle = '#1b1412';
  g.fillRect(280, 68, 464, 138);
  g.strokeStyle = '#f2be4d';
  g.lineWidth = 8;
  g.strokeRect(280, 68, 464, 138);
  g.fillStyle = '#fff0c4';
  g.font = 'bold 54px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('PIZZERIA', 512, 158);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBlueprintWallTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0c1c3a';
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(84,185,255,0.18)';
  g.lineWidth = 2;
  for (let i = 0; i <= 512; i += 32) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, 512);
    g.stroke();
    g.beginPath();
    g.moveTo(0, i);
    g.lineTo(512, i);
    g.stroke();
  }
  g.strokeStyle = 'rgba(120,210,255,0.34)';
  g.lineWidth = 3;
  for (let i = 0; i <= 512; i += 128) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i, 512);
    g.stroke();
    g.beginPath();
    g.moveTo(0, i);
    g.lineTo(512, i);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function makeLabBoardTex(mode: 'area' | 'math'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 440;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(512, 220, 40, 512, 220, 560);
  gr.addColorStop(0, '#17386b');
  gr.addColorStop(1, '#09152e');
  g.fillStyle = gr;
  g.fillRect(0, 0, 1024, 440);
  g.strokeStyle = '#58d6ff';
  g.lineWidth = 14;
  g.strokeRect(14, 14, 996, 412);
  g.textAlign = 'center';
  if (mode === 'area') {
    g.fillStyle = '#80e5ff';
    g.font = 'bold 54px "Arial Black", Impact, sans-serif';
    g.fillText('PIZZA GROWS BY AREA', 512, 128);
    g.fillStyle = '#ffe25e';
    g.font = 'bold 116px "Arial Black", Impact, sans-serif';
    g.fillText('A = π × r²', 512, 272);
    g.fillStyle = '#ff6b57';
    g.font = 'bold 46px "Arial Black", Arial, sans-serif';
    g.fillText('NOT BY WIDTH!', 512, 366);
  } else {
    g.fillStyle = '#75e6ff';
    g.font = 'bold 48px "Arial Black", Impact, sans-serif';
    g.fillText('EXACT PIZZA AREA MATH', 512, 102);
    g.fillStyle = '#ff9d75';
    g.font = 'bold 68px "Arial Black", Impact, sans-serif';
    g.fillText('2 × 12" = 226 in²', 268, 228);
    g.fillStyle = '#6dffb3';
    g.font = 'bold 68px "Arial Black", Impact, sans-serif';
    g.fillText('1 × 18" = 254 in²', 756, 228);
    g.fillStyle = '#ffe052';
    g.font = 'bold 64px "Arial Black", Impact, sans-serif';
    g.fillText('+28 SQ IN  ≈  2 FREE SLICES!', 512, 354);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBadgeTex(top: string, big: string, bg: string, fg = '#fff'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 140;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(6, 6, 308, 128);
  g.strokeStyle = '#181014';
  g.lineWidth = 10;
  g.strokeRect(6, 6, 308, 128);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.font = 'bold 30px "Arial Black", Arial, sans-serif';
  g.fillText(top, 160, 48);
  g.font = 'bold 58px "Arial Black", Impact, sans-serif';
  g.fillText(big, 160, 112);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeYesNoTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 680;
  c.height = 170;
  const g = c.getContext('2d')!;
  g.fillStyle = '#298a5b';
  g.fillRect(8, 10, 306, 150);
  g.strokeStyle = '#fff5d6';
  g.lineWidth = 10;
  g.strokeRect(8, 10, 306, 150);
  g.fillStyle = '#d9382c';
  g.fillRect(366, 10, 306, 150);
  g.strokeStyle = '#fff5d6';
  g.lineWidth = 10;
  g.strokeRect(366, 10, 306, 150);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.font = 'bold 74px "Arial Black", Impact, sans-serif';
  g.fillText('YES', 161, 112);
  g.fillText('NO', 519, 112);
  g.fillStyle = '#ffe05e';
  g.font = 'bold 34px "Arial Black", Arial, sans-serif';
  g.fillText('OR', 340, 98);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePizzaTopTex(pepperoniCount: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  // Golden baked crust edge
  g.fillStyle = '#c8803c';
  g.beginPath();
  g.arc(256, 256, 250, 0, Math.PI * 2);
  g.fill();
  // Rich tomato sauce rim
  g.fillStyle = '#c22922';
  g.beginPath();
  g.arc(256, 256, 218, 0, Math.PI * 2);
  g.fill();
  // Melted bubbling mozzarella
  g.fillStyle = '#f5ca5a';
  g.beginPath();
  g.arc(256, 256, 206, 0, Math.PI * 2);
  g.fill();
  // Crisp pepperoni disks
  for (let i = 0; i < pepperoniCount; i++) {
    const ang = (i / pepperoniCount) * Math.PI * 2 + (i % 2) * 0.35;
    const rad = i % 3 === 0 ? 58 : i % 3 === 1 ? 116 : 158;
    const px = 256 + Math.cos(ang) * rad;
    const py = 256 + Math.sin(ang) * rad;
    g.fillStyle = '#9e1c1a';
    g.beginPath();
    g.arc(px, py, 26, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c43229';
    g.beginPath();
    g.arc(px - 3, py - 3, 18, 0, Math.PI * 2);
    g.fill();
  }
  // Subtle basil specks
  for (let i = 0; i < 10; i++) {
    const ang = i * 2.4;
    const px = 256 + Math.cos(ang) * (40 + (i * 15) % 130);
    const py = 256 + Math.sin(ang) * (40 + (i * 23) % 130);
    g.fillStyle = '#2d7a3e';
    g.beginPath();
    g.ellipse(px, py, 12, 6, ang, 0, Math.PI * 2);
    g.fill();
  }
  // Slice cut lines
  g.strokeStyle = 'rgba(130,60,20,0.45)';
  g.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4;
    g.beginPath();
    g.moveTo(256 - Math.cos(a) * 245, 256 - Math.sin(a) * 245);
    g.lineTo(256 + Math.cos(a) * 245, 256 + Math.sin(a) * 245);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShaftTex(r: number, gr: number, b: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, `rgba(${r},${gr},${b},0.82)`);
  v.addColorStop(0.55, `rgba(${r},${gr},${b},0.3)`);
  v.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  g.fillStyle = v;
  g.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- Reusable 3D Pizza Disc ----------
const PizzaDisc: React.FC<{
  position: [number, number, number];
  radius: number;
  height?: number;
  topTex: THREE.CanvasTexture;
  glow?: number;
  rotation?: [number, number, number];
}> = ({position, radius, height = 0.055, topTex, glow = 0, rotation = [0, 0, 0]}) => (
  <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius * 1.02, height, 32]} />
      <meshToonMaterial color="#c8803c" emissive="#ffbe55" emissiveIntensity={glow * 0.16} />
    </mesh>
    <mesh position={[0, height / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius * 0.99, 32]} />
      <meshToonMaterial map={topTex} emissive="#ffd86e" emissiveIntensity={glow * 0.22} />
    </mesh>
  </group>
);

// ---------- Floating Motes / Embers ----------
const Motes: React.FC<{count: number; xSpan: number; yMin: number; yMax: number; zMin: number; zMax: number; t: number; color: string; seed: number}> = ({
  count,
  xSpan,
  yMin,
  yMax,
  zMin,
  zMax,
  t,
  color,
  seed,
}) => (
  <group>
    {Array.from({length: count}).map((_, i) => {
      const rx = (hash(seed + i * 3.1) - 0.5) * xSpan;
      const ry0 = yMin + hash(seed + i * 7.3) * (yMax - yMin);
      const rz = zMin + hash(seed + i * 11.7) * (zMax - zMin);
      const px = rx + Math.sin(t * 0.8 + i * 1.7) * 0.22;
      const py = ry0 + Math.cos(t * 0.65 + i * 2.1) * 0.18;
      const sc = 0.02 + hash(seed + i * 5.9) * 0.024;
      return (
        <mesh key={i} position={[px, py, rz]} scale={sc}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color={color} transparent opacity={0.44 + 0.26 * Math.sin(t * 2.6 + i)} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      );
    })}
  </group>
);

// ---------- Animated Pizzeria Side Booth with Diners ----------
const JACKETS = ['#2d4066', '#8f303a', '#2c5e4e', '#6e4726', '#424a61', '#7a3548'];
const SKINS = ['#ebd0b7', '#c9936e', '#f4dcc6', '#a87450'];
const HAIRS = ['#1e1614', '#40291c', '#734d2a', '#2b2428'];

const DiningBooth: React.FC<{x: number; z: number; t: number; seed: number; pieTex: THREE.CanvasTexture}> = ({x, z, t, seed, pieTex}) => (
  <group position={[x, 0, z]}>
    {/* Wooden table + tiny glowing pizza */}
    <mesh position={[0, 0.54, 0]} castShadow>
      <boxGeometry args={[1.3, 0.07, 0.82]} />
      <meshToonMaterial color="#5e321e" />
    </mesh>
    <mesh position={[0, 0.26, 0]}>
      <cylinderGeometry args={[0.08, 0.22, 0.52, 10]} />
      <meshToonMaterial color="#2a1d19" />
    </mesh>
    <PizzaDisc position={[0, 0.59, 0]} radius={0.22} height={0.03} topTex={pieTex} />
    {/* Two animated seated diners flanking the booth */}
    {[-0.55, 0.55].map((dx, i) => {
      const idx = seed * 7 + i;
      const bob = Math.sin(t * (1.35 + hash(idx * 3.1) * 0.6) + idx) * 0.025;
      const turn = Math.sin(t * 0.7 + idx * 1.9) * 0.18;
      return (
        <group key={i} position={[dx, 0, 0]}>
          {/* Red diner booth bench */}
          <mesh position={[dx * 0.25, 0.36, 0]} castShadow>
            <boxGeometry args={[0.45, 0.58, 0.92]} />
            <meshToonMaterial color="#9e2629" />
          </mesh>
          <group position={[0, bob, 0]} rotation={[0, turn, 0]}>
            <mesh position={[0, 0.68, 0]} castShadow>
              <capsuleGeometry args={[0.16, 0.24, 6, 10]} />
              <meshToonMaterial color={JACKETS[idx % JACKETS.length]} />
            </mesh>
            <mesh position={[0, 1.04, 0]}>
              <sphereGeometry args={[0.145, 10, 10]} />
              <meshToonMaterial color={SKINS[idx % SKINS.length]} />
            </mesh>
            <mesh position={[0, 1.11, -0.02]} scale={[1.04, 0.72, 1.04]}>
              <sphereGeometry args={[0.146, 10, 10]} />
              <meshToonMaterial color={HAIRS[idx % HAIRS.length]} />
            </mesh>
          </group>
        </group>
      );
    })}
  </group>
);

export const SetBefore: React.FC<P> = ({f}) => {
  const t = f / 30;
  const kMood = moodAt(f);

  const tex = useMemo(
    () => ({
      brick: makeBrickWallTex(),
      floor: makeCheckerFloorTex(),
      awning: makeAwningTex(),
      menu: makePizzaMenuTex(),
      counter: makeCounterFrontTex(),
      labWall: makeBlueprintWallTex(),
      boardArea: makeLabBoardTex('area'),
      boardMath: makeLabBoardTex('math'),
      badge226: makeBadgeTex('TWO 12" PIES', '226 in²', '#d9483b'),
      badge254: makeBadgeTex('ONE 18" PIE', '254 in²', '#268a5c'),
      badgeDiff: makeBadgeTex('EXTRA PIZZA', '+28 in²', '#f0a61d', '#1a1208'),
      yesNo: makeYesNoTex(),
      pie12: makePizzaTopTex(10),
      pie18: makePizzaTopTex(16),
      warmShaft: makeShaftTex(255, 222, 146),
      coolShaft: makeShaftTex(130, 210, 255),
    }),
    []
  );

  // Math Lab Live Proof Choreography!
  const inArea = t >= 9.66 && t < 12.69;
  const show12s = t >= 12.69;
  const pop12 = show12s ? backOut((t - 12.69) / 0.42) : 0;
  const show18 = t >= 16.40;
  const pop18 = show18 ? backOut((t - 16.40) / 0.42) : 0;
  // On "diff" (19.30s), the two 12" pies slide INTO the center 18" pie footprint exposing the pulsing golden +28 SQ IN ring!
  const slideK = ease(19.30, 20.15, t);
  const showDiff = t >= 19.30;
  const showSlices = t >= 21.68;
  const slicePop = showSlices ? backOut((t - 21.68) / 0.38) : 0;
  const showYesNo = t >= 25.55 && t < 27.25;
  const yesPop = showYesNo ? backOut((t - 25.55) / 0.22) : 0;

  // Flickering wood-fire oven flame intensity
  const flame = 0.85 + Math.sin(t * 14) * 0.14 + Math.cos(t * 9.5) * 0.08;

  return (
    <>
      {/* ================================================================= */}
      {/* LOCATION A: WARM BRICK ARTISAN PIZZERIA (x = 0)                   */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial map={tex.floor} roughness={0.86} />
        </mesh>
        {/* Warm brick walls */}
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshToonMaterial map={tex.brick} />
        </mesh>
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.brick} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.brick} />
        </mesh>
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#241310" />
        </mesh>

        {/* Italian awning strip framing the back wall top */}
        <mesh position={[0, 4.35, -1.25]}>
          <planeGeometry args={[11.2, 0.72]} />
          <meshBasicMaterial map={tex.awning} />
        </mesh>

        {/* Frame-1 Proof Menu Board (high at y=3.15 so chef's head at y=1.34 stays 100% clear!) */}
        <mesh position={[0, 3.15, -1.28]}>
          <planeGeometry args={[7.0, 1.72]} />
          <meshBasicMaterial map={tex.menu} />
        </mesh>

        {/* Glowing Brick Wood-Fire Pizza Oven (behind-left, clear of chef & counter!) */}
        <group position={[-3.35, 0, -0.45]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[2.0, 1.8, 1.1]} />
            <meshToonMaterial color="#8f3b28" />
          </mesh>
          <mesh position={[0, 1.85, 0]} castShadow>
            <sphereGeometry args={[0.92, 18, 14]} />
            <meshToonMaterial color="#a64830" />
          </mesh>
          {/* Glowing fire mouth */}
          <mesh position={[0, 1.25, 0.56]}>
            <circleGeometry args={[0.48, 18, 0, Math.PI]} />
            <meshBasicMaterial color="#ff9d2e" />
          </mesh>
          {/* Live animated flickering flames */}
          {[
            [-0.14, 0.2],
            [0.0, 0.28],
            [0.14, 0.18],
          ].map(([fx, fh], i) => (
            <mesh key={i} position={[fx, 1.28 + fh * 0.45, 0.58]} scale={[0.14, fh * flame, 0.1]}>
              <coneGeometry args={[1, 2, 8]} />
              <meshBasicMaterial color={i === 1 ? '#fff08a' : '#ff6b22'} />
            </mesh>
          ))}
          <pointLight position={[0, 1.35, 1.1]} intensity={10 * flame} distance={7} color="#ff8e38" />
        </group>

        {/* Packed Animated Dining Booths on both wings (outside hero zone x=-2.7..+2.7!) */}
        <DiningBooth x={-5.4} z={1.4} t={t} seed={1} pieTex={tex.pie12} />
        <DiningBooth x={-5.4} z={3.5} t={t} seed={2} pieTex={tex.pie18} />
        <DiningBooth x={5.4} z={1.4} t={t} seed={3} pieTex={tex.pie18} />
        <DiningBooth x={5.4} z={3.5} t={t} seed={4} pieTex={tex.pie12} />

        {/* Hanging Edison Lamps + Soft Additive Volumetric Cones */}
        {[-1.7, 0.0, 1.7].map((lx) => (
          <group key={lx} position={[lx, 4.15, 2.05]}>
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
              <meshToonMaterial color="#2b211e" />
            </mesh>
            <mesh>
              <coneGeometry args={[0.28, 0.22, 14]} />
              <meshToonMaterial color="#2b211e" />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <sphereGeometry args={[0.1, 10, 10]} />
              <meshBasicMaterial color="#ffeaa0" />
            </mesh>
            <mesh position={[0, -1.55, 0]} renderOrder={4}>
              <coneGeometry args={[1.05, 3.0, 18, 1, true]} />
              <meshBasicMaterial
                map={tex.warmShaft}
                color="#ffe09e"
                transparent
                opacity={0.14}
                side={THREE.DoubleSide}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        ))}

        {/* Drifting warm flour / steam motes */}
        <Motes count={26} xSpan={8.0} yMin={0.85} yMax={3.9} zMin={0.0} zMax={4.2} t={t} color="#ffe7b0" seed={17} />

        {/* Warm layered practical lighting */}
        <pointLight position={[0, 3.6, 3.2]} intensity={16} distance={16} decay={1.2} color="#ffd99a" />
        <pointLight position={[1.1, 2.1, 2.9]} intensity={10} distance={9} decay={1.3} color="#ffcf78" />

        {/* Waist-height 0.62m Marble Prep Counter (matches COUNTER_SOLID!) */}
        <group position={[0, 0, 2.1]}>
          <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 0.56, 0.88]} />
            <meshToonMaterial color="#5e2e1d" />
          </mesh>
          <mesh position={[0, 0.28, 0.445]}>
            <planeGeometry args={[3.78, 0.54]} />
            <meshBasicMaterial map={tex.counter} />
          </mesh>
          <mesh position={[0, 0.59, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.94, 0.06, 0.98]} />
            <meshToonMaterial color="#f5ebda" />
          </mesh>
        </group>

        {/* Pizzas on counter: TWO 12" (left) vs ONE GIANT 18" (right)! Exact 1:1.5 radius ratio */}
        <PizzaDisc position={[-0.95, 0.66, 2.08]} radius={0.3} topTex={tex.pie12} glow={t < 7.84 ? 0.6 : 0.2} />
        <PizzaDisc position={[-0.25, 0.66, 2.08]} radius={0.3} topTex={tex.pie12} glow={t < 7.84 ? 0.6 : 0.2} />
        <PizzaDisc position={[0.68, 0.67, 2.08]} radius={0.45} topTex={tex.pie18} glow={t >= 2.3 ? 0.9 : 0.3} />

        {/* Instant YES | NO binary comment banner */}
        {showYesNo && yesPop > 0.02 && (
          <mesh position={[0, 2.05, 2.15]} scale={[yesPop * 2.05, yesPop * 0.51, 1]} renderOrder={6}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial map={tex.yesNo} transparent depthWrite={false} />
          </mesh>
        )}
      </group>

      {/* ================================================================= */}
      {/* LOCATION B: MIDNIGHT-BLUE PIZZA MATH LAB (x = 32)                 */}
      {/* ================================================================= */}
      <group position={[32, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial map={tex.labWall} roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshBasicMaterial map={tex.labWall} />
        </mesh>
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshBasicMaterial map={tex.labWall} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshBasicMaterial map={tex.labWall} />
        </mesh>
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#060f22" />
        </mesh>

        {/* Giant Blueprint Proof Board */}
        <mesh position={[0, 3.12, -1.3]}>
          <planeGeometry args={[8.8, 3.78]} />
          <meshBasicMaterial map={inArea ? tex.boardArea : tex.boardMath} />
        </mesh>

        {/* Cool cyan spotlight shaft + golden geometry sparkles */}
        <spotLight position={[0, 4.9, 5.2]} angle={0.55} penumbra={0.85} intensity={44 * Math.max(0.6, kMood)} distance={16} color="#9ee0ff" />
        <pointLight position={[0, 2.4, 2.0]} intensity={14} distance={14} decay={1.2} color="#7dd4ff" />
        <mesh position={[0, 3.4, 1.55]} renderOrder={5}>
          <coneGeometry args={[2.5, 5.6, 24, 1, true]} />
          <meshBasicMaterial
            map={tex.coolShaft}
            color="#8cd8ff"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <Motes count={32} xSpan={8.5} yMin={0.9} yMax={4.6} zMin={-0.6} zMax={4.6} t={t} color="#99e4ff" seed={53} />

        {/* Glowing Proof Pedestal Base */}
        <mesh position={[0, 0.2, 1.55]} castShadow receiveShadow>
          <cylinderGeometry args={[1.65, 1.75, 0.4, 32]} />
          <meshToonMaterial color="#173463" emissive="#2a7bd1" emissiveIntensity={0.28} />
        </mesh>

        {/* Animated 3D Proof: TWO 12" pies (r=0.42 -> 1.5:1 vs 18" r=0.63!) */}
        {show12s && pop12 > 0.02 && (
          <group>
            <PizzaDisc
              position={[-1.14 * (1 - slideK) - 0.14 * slideK, 0.48 + (1 - pop12) * 1.1 + slideK * 0.08, 1.55]}
              radius={0.42 * pop12}
              topTex={tex.pie12}
              glow={0.9}
              rotation={[0, t * 0.35, 0]}
            />
            <PizzaDisc
              position={[1.14 * (1 - slideK) + 0.14 * slideK, 0.48 + (1 - pop12) * 1.1 + slideK * 0.14, 1.55]}
              radius={0.42 * pop12}
              topTex={tex.pie12}
              glow={0.9}
              rotation={[0, -t * 0.35, 0]}
            />
            {!showDiff && (
              <mesh position={[-1.14, 1.12, 1.95]}>
                <planeGeometry args={[1.08, 0.47]} />
                <meshBasicMaterial map={tex.badge226} />
              </mesh>
            )}
          </group>
        )}

        {/* Giant 18" Pizza slamming in (exact r=0.63 -> 2.25x area of one 12"!) */}
        {show18 && pop18 > 0.02 && (
          <group>
            <PizzaDisc
              position={[0, 0.44 + (1 - pop18) * 1.4, 1.55]}
              radius={0.63 * pop18}
              height={0.075}
              topTex={tex.pie18}
              glow={1.15}
              rotation={[0, t * 0.22, 0]}
            />
            {!showDiff && (
              <mesh position={[0, 1.46, 1.95]}>
                <planeGeometry args={[1.18, 0.52]} />
                <meshBasicMaterial map={tex.badge254} />
              </mesh>
            )}
          </group>
        )}

        {/* Pulsing Neon-Gold +28 SQ IN Outer Ring exposed when the two 12s slide into the 18"! */}
        {showDiff && (
          <group position={[0, 0.58, 1.55]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.56, 0.72 + Math.sin(t * 9) * 0.03, 36]} />
              <meshBasicMaterial color="#ffe04d" side={THREE.DoubleSide} transparent opacity={0.85} />
            </mesh>
            <mesh position={[0, 0.88, 0.55]}>
              <planeGeometry args={[1.3, 0.56]} />
              <meshBasicMaterial map={tex.badgeDiff} />
            </mesh>
          </group>
        )}

        {/* Two Extra Glowing Bonus Pepperoni Slices popping & spinning! */}
        {showSlices && slicePop > 0.02 && (
          <group position={[0, 1.15 + slicePop * 0.28, 1.55]}>
            {[-0.72, 0.72].map((sx, i) => (
              <group key={i} position={[sx, Math.sin(t * 4.5 + i * 2) * 0.09, 0]} rotation={[0.55, t * 2.2 + i * Math.PI, 0]} scale={slicePop}>
                {/* Golden baked crust rim along base of wedge */}
                <mesh position={[0, 0.0, 0.25]} rotation={[0, 0, Math.PI / 2]}>
                  <capsuleGeometry args={[0.055, 0.36, 4, 8]} />
                  <meshToonMaterial color="#c8803c" emissive="#ffbe44" emissiveIntensity={0.35} />
                </mesh>
                {/* Cheese wedge body */}
                <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 1.0, 0.16]}>
                  <cylinderGeometry args={[0.0, 0.28, 0.52, 3]} />
                  <meshToonMaterial color="#ffd84d" emissive="#ffb82b" emissiveIntensity={0.6} />
                </mesh>
                {/* Pepperoni dots */}
                {[[-0.06, 0.12], [0.07, 0.11], [0.0, -0.02]].map(([px, pz], j) => (
                  <mesh key={j} position={[px, 0.036, pz]} rotation={[-Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.052, 12]} />
                    <meshBasicMaterial color="#b9241e" side={THREE.DoubleSide} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        )}
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
