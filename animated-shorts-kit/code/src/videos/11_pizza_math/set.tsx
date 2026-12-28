// Single high-craft, bright sunlit Artisan Italian Pizzeria set for 11_pizza_math (ZERO dark scenes!):
//   - Warm Tuscan cream plaster + sunlit terracotta brick wainscoting + Italian checkerboard marble floor
//   - Arched sunlit side windows casting golden sunbeams + warm Edison pendant light cones + floating flour motes
//   - Brick wood-fire dome oven w/ live flames, oak firewood cubby & brass pizza peel
//   - Overhead dynamic menu/proof board (Frame-1 $18 vs $18 -> AREA = pi*r^2 -> 226 vs 254 -> +28 FREE!)
//   - Artisan back shelf (olive oil bottles, tomato tins, red pizza boxes, hanging copper pans)
//   - 4 lively dining booths with animated diners + potted basil/olive plants on wings
//   - Waist-height 0.62m marble counter where ALL pizza math happens cleanly up close!
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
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
function makeBrickTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e5d5be'; // warm cream mortar for bright sunny look
  g.fillRect(0, 0, 512, 512);
  const rows = 16;
  const bh = 512 / rows;
  const bw = 64;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2);
    for (let x = -bw; x < 512 + bw; x += bw) {
      const rnd = hash(r * 31 + x * 0.7);
      const R = Math.round(186 + rnd * 36);
      const G = Math.round(92 + rnd * 26);
      const B = Math.round(62 + rnd * 18);
      g.fillStyle = `rgb(${R},${G},${B})`;
      g.fillRect(x + off + 3, r * bh + 3, bw - 6, bh - 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

function makePlasterTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#fff4de');
  gr.addColorStop(0.55, '#f9e6c4');
  gr.addColorStop(1, '#efd2a6');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = hash(i * 3.1) * 512;
    const y = hash(i * 7.3) * 512;
    const rad = 2 + hash(i * 5.9) * 8;
    g.fillStyle = i % 2 === 0 ? 'rgba(255,250,235,0.22)' : 'rgba(210,168,118,0.14)';
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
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
      g.fillStyle = dark ? '#c47b54' : '#f7ebd4';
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
  const cols = ['#c92f2b', '#fff8ea', '#2b7a4b'];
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

function makeBoardTex(mode: 'menu' | 'area' | 'math'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#253129'; // warm classic Italian chalkboard green
  g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = '#e5a93c';
  g.lineWidth = 14;
  g.strokeRect(10, 10, 1004, 236);
  g.textAlign = 'center';

  if (mode === 'menu') {
    g.fillStyle = '#ffb085';
    g.font = 'bold 44px "Arial Black", Impact, sans-serif';
    g.fillText('TWO 12" PIES', 260, 88);
    g.fillStyle = '#fff9eb';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('$18', 260, 178);
    g.fillStyle = '#e8d7bd';
    g.font = 'bold 26px Arial, sans-serif';
    g.fillText('226 SQ IN TOTAL', 260, 218);

    g.fillStyle = '#ffd052';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('VS', 512, 146);

    g.fillStyle = '#73f0b0';
    g.font = 'bold 44px "Arial Black", Impact, sans-serif';
    g.fillText('ONE 18" PIE', 764, 88);
    g.fillStyle = '#ffe96b';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('$18', 764, 178);
    g.fillStyle = '#a8f7cb';
    g.font = 'bold 26px Arial, sans-serif';
    g.fillText('254 SQ IN (+28 FREE!)', 764, 218);
  } else if (mode === 'area') {
    g.fillStyle = '#fff4d6';
    g.font = 'bold 44px "Arial Black", Impact, sans-serif';
    g.fillText('PIZZA GROWS BY AREA — NOT WIDTH!', 512, 86);
    g.fillStyle = '#ffe052';
    g.font = 'bold 104px "Arial Black", Impact, sans-serif';
    g.fillText('A = π × r²', 512, 200);
  } else {
    g.fillStyle = '#ffb085';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('2 × 12" = 226 in²', 274, 114);
    g.fillStyle = '#73f0b0';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('1 × 18" = 254 in²', 750, 114);
    g.fillStyle = '#ffe252';
    g.font = 'bold 56px "Arial Black", Impact, sans-serif';
    g.fillText('+28 SQ IN  ≈  2 FREE SLICES!', 512, 206);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCounterFrontTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 150;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8b4528';
  g.fillRect(0, 0, 1024, 150);
  for (let x = 0; x < 1024; x += 48) {
    g.fillStyle = x % 96 === 0 ? '#a15330' : '#7a3c22';
    g.fillRect(x, 12, 42, 126);
  }
  g.fillStyle = '#f0be59';
  g.fillRect(0, 0, 1024, 12);
  g.fillRect(0, 138, 1024, 12);
  g.fillStyle = '#fff5e0';
  g.fillRect(306, 28, 412, 94);
  g.strokeStyle = '#c92f2b';
  g.lineWidth = 7;
  g.strokeRect(306, 28, 412, 94);
  g.fillStyle = '#2b1b14';
  g.font = 'bold 52px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('PIZZERIA', 512, 93);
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
  g.strokeStyle = '#22140c';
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
  g.strokeStyle = '#fff8ea';
  g.lineWidth = 10;
  g.strokeRect(8, 10, 306, 150);
  g.fillStyle = '#d9382c';
  g.fillRect(366, 10, 306, 150);
  g.strokeStyle = '#fff8ea';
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
  g.fillStyle = '#cf863e';
  g.beginPath();
  g.arc(256, 256, 250, 0, Math.PI * 2);
  g.fill();
  // Rich tomato sauce rim
  g.fillStyle = '#cb2c24';
  g.beginPath();
  g.arc(256, 256, 218, 0, Math.PI * 2);
  g.fill();
  // Melted bubbling mozzarella
  g.fillStyle = '#f8d062';
  g.beginPath();
  g.arc(256, 256, 206, 0, Math.PI * 2);
  g.fill();
  // Crisp pepperoni disks
  for (let i = 0; i < pepperoniCount; i++) {
    const ang = (i / pepperoniCount) * Math.PI * 2 + (i % 2) * 0.35;
    const rad = i % 3 === 0 ? 58 : i % 3 === 1 ? 116 : 158;
    const px = 256 + Math.cos(ang) * rad;
    const py = 256 + Math.sin(ang) * rad;
    g.fillStyle = '#a61f1a';
    g.beginPath();
    g.arc(px, py, 26, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#cf372b';
    g.beginPath();
    g.arc(px - 3, py - 3, 18, 0, Math.PI * 2);
    g.fill();
  }
  // Basil leaves
  for (let i = 0; i < 10; i++) {
    const ang = i * 2.4;
    const px = 256 + Math.cos(ang) * (40 + (i * 15) % 130);
    const py = 256 + Math.sin(ang) * (40 + (i * 23) % 130);
    g.fillStyle = '#2f8241';
    g.beginPath();
    g.ellipse(px, py, 12, 6, ang, 0, Math.PI * 2);
    g.fill();
  }
  // Slice cut lines
  g.strokeStyle = 'rgba(130,60,20,0.48)';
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

function makeShaftTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, 'rgba(255,242,196,0.78)');
  v.addColorStop(0.55, 'rgba(255,228,158,0.28)');
  v.addColorStop(1, 'rgba(255,228,158,0)');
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
}> = ({position, radius, height = 0.052, topTex, glow = 0, rotation = [0, 0, 0]}) => (
  <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius * 1.02, height, 32]} />
      <meshToonMaterial color="#cf863e" emissive="#ffc155" emissiveIntensity={glow * 0.14} />
    </mesh>
    <mesh position={[0, height / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius * 0.99, 32]} />
      <meshToonMaterial map={topTex} emissive="#ffde78" emissiveIntensity={glow * 0.18} />
    </mesh>
  </group>
);

// ---------- Floating Sunlit Flour / Dust Motes ----------
const Motes: React.FC<{count: number; t: number}> = ({count, t}) => (
  <group>
    {Array.from({length: count}).map((_, i) => {
      const rx = (hash(17 + i * 3.1) - 0.5) * 8.6;
      const ry0 = 0.9 + hash(17 + i * 7.3) * 3.1;
      const rz = -0.2 + hash(17 + i * 11.7) * 4.4;
      const px = rx + Math.sin(t * 0.8 + i * 1.7) * 0.2;
      const py = ry0 + Math.cos(t * 0.65 + i * 2.1) * 0.16;
      const sc = 0.018 + hash(17 + i * 5.9) * 0.02;
      return (
        <mesh key={i} position={[px, py, rz]} scale={sc}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color="#fff3c9" transparent opacity={0.42 + 0.24 * Math.sin(t * 2.4 + i)} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      );
    })}
  </group>
);

// ---------- Potted Olive/Basil Plant ----------
const PottedPlant: React.FC<{x: number; z: number; t: number; seed: number}> = ({x, z, t, seed}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.26, 0]} castShadow>
      <cylinderGeometry args={[0.24, 0.18, 0.52, 12]} />
      <meshToonMaterial color="#c96b43" />
    </mesh>
    <group position={[0, 0.55, 0]} rotation={[0, 0, Math.sin(t * 1.4 + seed) * 0.04]}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <sphereGeometry args={[0.26, 10, 10]} />
        <meshToonMaterial color="#3c8a4b" />
      </mesh>
      <mesh position={[-0.14, 0.34, 0.06]}>
        <sphereGeometry args={[0.16, 8, 8]} />
        <meshToonMaterial color="#4da35c" />
      </mesh>
      <mesh position={[0.14, 0.31, -0.05]}>
        <sphereGeometry args={[0.17, 8, 8]} />
        <meshToonMaterial color="#357842" />
      </mesh>
    </group>
  </group>
);

// ---------- Sunlit Arched Bistro Window ----------
const BistroWindow: React.FC<{x: number; z: number; rotY: number; shaftTex: THREE.CanvasTexture}> = ({x, z, rotY, shaftTex}) => (
  <group position={[x, 2.75, z]} rotation={[0, rotY, 0]}>
    {/* Bright morning sky glass */}
    <mesh>
      <planeGeometry args={[2.1, 2.2]} />
      <meshBasicMaterial color="#b9e6ff" />
    </mesh>
    <mesh position={[0, 1.1, 0]}>
      <circleGeometry args={[1.05, 18, 0, Math.PI]} />
      <meshBasicMaterial color="#c8edff" />
    </mesh>
    {/* Cream window mullions */}
    <mesh position={[0, 0, 0.03]}>
      <boxGeometry args={[0.09, 2.25, 0.08]} />
      <meshToonMaterial color="#fff5e2" />
    </mesh>
    <mesh position={[0, 0.1, 0.03]}>
      <boxGeometry args={[2.15, 0.09, 0.08]} />
      <meshToonMaterial color="#fff5e2" />
    </mesh>
    {/* Diagonal golden sunlight beam streaming into pizzeria */}
    <mesh position={[0, -0.5, 1.6]} rotation={[0.95, 0, 0]} renderOrder={3}>
      <planeGeometry args={[2.0, 3.6]} />
      <meshBasicMaterial map={shaftTex} color="#fff0bd" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  </group>
);

// ---------- Animated Pizzeria Side Booth with Diners ----------
const JACKETS = ['#2f5a87', '#c4453d', '#2e7d5f', '#d4822a', '#52628a', '#b54a68'];
const SKINS = ['#ebd0b7', '#c9936e', '#f4dcc6', '#a87450'];
const HAIRS = ['#261c19', '#4a2f1f', '#7a522c', '#33292c'];

const DiningBooth: React.FC<{x: number; z: number; t: number; seed: number; pieTex: THREE.CanvasTexture}> = ({x, z, t, seed, pieTex}) => (
  <group position={[x, 0, z]}>
    {/* Wooden table + red tablecloth accent + pizza */}
    <mesh position={[0, 0.54, 0]} castShadow>
      <boxGeometry args={[1.3, 0.07, 0.82]} />
      <meshToonMaterial color="#fff5e4" />
    </mesh>
    <mesh position={[0, 0.545, 0]}>
      <boxGeometry args={[1.32, 0.05, 0.42]} />
      <meshToonMaterial color="#c93830" />
    </mesh>
    <mesh position={[0, 0.26, 0]}>
      <cylinderGeometry args={[0.08, 0.22, 0.52, 10]} />
      <meshToonMaterial color="#593524" />
    </mesh>
    <PizzaDisc position={[0, 0.59, 0]} radius={0.22} height={0.03} topTex={pieTex} />
    {[-0.55, 0.55].map((dx, i) => {
      const idx = seed * 7 + i;
      const bob = Math.sin(t * (1.35 + hash(idx * 3.1) * 0.6) + idx) * 0.025;
      const turn = Math.sin(t * 0.7 + idx * 1.9) * 0.18;
      return (
        <group key={i} position={[dx, 0, 0]}>
          <mesh position={[dx * 0.25, 0.36, 0]} castShadow>
            <boxGeometry args={[0.45, 0.58, 0.92]} />
            <meshToonMaterial color="#c23632" />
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

  const tex = useMemo(
    () => ({
      brick: makeBrickTex(),
      plaster: makePlasterTex(),
      floor: makeCheckerFloorTex(),
      awning: makeAwningTex(),
      menu: makeBoardTex('menu'),
      boardArea: makeBoardTex('area'),
      boardMath: makeBoardTex('math'),
      counter: makeCounterFrontTex(),
      badge226: makeBadgeTex('TWO 12" PIES', '226 in²', '#d9483b'),
      badge254: makeBadgeTex('ONE 18" PIE', '254 in²', '#268a5c'),
      badgeDiff: makeBadgeTex('EXTRA PIZZA', '+28 in²', '#f2ad1f', '#1e1406'),
      yesNo: makeYesNoTex(),
      pie12: makePizzaTopTex(10),
      pie18: makePizzaTopTex(16),
      warmShaft: makeShaftTex(),
    }),
    []
  );

  // Bright, crisp pizza proof choreography right on the sunlit counter!
  const boardMap = t >= 9.66 && t < 12.69 ? tex.boardArea : t >= 12.69 && t < 24.42 ? tex.boardMath : tex.menu;
  const show12Badge = t >= 12.69 && t < 19.30;
  const pop12Badge = show12Badge ? backOut((t - 12.69) / 0.28) : 0;
  const show18Badge = t >= 16.40 && t < 19.30;
  const pop18Badge = show18Badge ? backOut((t - 16.40) / 0.28) : 0;

  // Slide into center overlay on "diff" (19.30..24.42s), then back to Frame-1 layout on "ask" (24.42s+)
  const toStack = ease(19.30, 19.95, t) * (1 - ease(24.30, 24.65, t));
  const lift12 = ease(12.69, 13.05, t) * (1 - ease(16.25, 16.55, t)) * 0.08;
  const lift18 = ease(16.40, 16.75, t) * (1 - ease(19.15, 19.45, t)) * 0.09;
  const showDiff = t >= 19.30 && t < 24.42;
  const diffPop = showDiff ? backOut((t - 19.30) / 0.28) : 0;
  const showSlices = t >= 21.68 && t < 24.42;
  const slicePop = showSlices ? backOut((t - 21.68) / 0.34) : 0;
  const showYesNo = t >= 25.55 && t < 27.25;
  const yesPop = showYesNo ? backOut((t - 25.55) / 0.22) : 0;

  // Smooth pizza coordinates (exact 1:1.5 radius ratio: r=0.30 vs r=0.45)
  const p12ax = -0.96 * (1 - toStack) + -0.15 * toStack;
  const p12ay = 0.655 + lift12 + toStack * 0.08;
  const p12bx = -0.32 * (1 - toStack) + 0.15 * toStack;
  const p12by = 0.655 + lift12 + toStack * 0.125;
  const p18x = 0.68 * (1 - toStack);
  const p18y = 0.66 + lift18;

  const flame = 0.88 + Math.sin(t * 14) * 0.12 + Math.cos(t * 9.5) * 0.07;

  return (
    <group position={[0, 0, 0]}>
      {/* Bright sunlit Italian checkerboard marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
        <planeGeometry args={[18, 17]} />
        <meshStandardMaterial map={tex.floor} roughness={0.78} />
      </mesh>

      {/* Two-tone Artisan Walls: warm cream plaster upper + bright terracotta brick lower wainscoting */}
      <mesh position={[0, 3.85, -1.45]} receiveShadow>
        <planeGeometry args={[18, 3.7]} />
        <meshToonMaterial map={tex.plaster} />
      </mesh>
      <mesh position={[0, 1.0, -1.44]} receiveShadow>
        <planeGeometry args={[18, 2.0]} />
        <meshToonMaterial map={tex.brick} />
      </mesh>
      {/* Cream chair-rail trim separating plaster & brick */}
      <mesh position={[0, 2.0, -1.40]}>
        <boxGeometry args={[18, 0.12, 0.08]} />
        <meshToonMaterial color="#fff3d9" />
      </mesh>

      {/* Side walls + sunlit ceiling */}
      <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[17, 5.8]} />
        <meshToonMaterial map={tex.plaster} />
      </mesh>
      <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[17, 5.8]} />
        <meshToonMaterial map={tex.plaster} />
      </mesh>
      <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 17]} />
        <meshBasicMaterial color="#f5e6cc" />
      </mesh>

      {/* Diagonal Sunlit Bistro Windows on both wings pouring morning light */}
      <BistroWindow x={-8.65} z={2.3} rotY={Math.PI / 2} shaftTex={tex.warmShaft} />
      <BistroWindow x={8.65} z={2.3} rotY={-Math.PI / 2} shaftTex={tex.warmShaft} />

      {/* Italian Awning framing the back wall top */}
      <mesh position={[0, 4.35, -1.25]}>
        <planeGeometry args={[11.2, 0.72]} />
        <meshBasicMaterial map={tex.awning} />
      </mesh>

      {/* Dynamic High-Contrast Menu / Pizza-Math Board (clear above chef's head at y=1.34!) */}
      <mesh position={[0, 3.05, -1.28]}>
        <planeGeometry args={[7.0, 1.75]} />
        <meshBasicMaterial map={boardMap} />
      </mesh>

      {/* Brick Wood-Fire Pizza Oven (behind-left, lively glowing flames & firewood cubby!) */}
      <group position={[-3.15, 0, -0.45]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[2.0, 1.8, 1.1]} />
          <meshToonMaterial color="#c95d3e" />
        </mesh>
        {/* Stacked oak firewood cubby */}
        <mesh position={[0, 0.36, 0.48]}>
          <boxGeometry args={[1.1, 0.48, 0.25]} />
          <meshToonMaterial color="#3b2316" />
        </mesh>
        {[-0.3, -0.1, 0.1, 0.3].map((lx, i) => (
          <mesh key={i} position={[lx, 0.28 + (i % 2) * 0.12, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.22, 8]} />
            <meshToonMaterial color="#9c6b3d" />
          </mesh>
        ))}
        <mesh position={[0, 1.85, 0]} castShadow>
          <sphereGeometry args={[0.92, 18, 14]} />
          <meshToonMaterial color="#d46848" />
        </mesh>
        <mesh position={[0, 1.25, 0.56]}>
          <circleGeometry args={[0.48, 18, 0, Math.PI]} />
          <meshBasicMaterial color="#ff9d2e" />
        </mesh>
        {[
          [-0.14, 0.2],
          [0.0, 0.28],
          [0.14, 0.18],
        ].map(([fx, fh], i) => (
          <mesh key={i} position={[fx, 1.28 + fh * 0.45, 0.58]} scale={[0.14, fh * flame, 0.1]}>
            <coneGeometry args={[1, 2, 8]} />
            <meshBasicMaterial color={i === 1 ? '#fff49c' : '#ff6b22'} />
          </mesh>
        ))}
        <pointLight position={[0, 1.35, 1.15]} intensity={10 * flame} distance={7} color="#ff9e4a" />
      </group>

      {/* Artisan Back-Wall Shelf (behind-right: stacked red pizza boxes, olive oil & copper pans!) */}
      <group position={[3.05, 0, -0.95]}>
        <mesh position={[0, 1.55, 0]} castShadow>
          <boxGeometry args={[1.95, 0.08, 0.46]} />
          <meshToonMaterial color="#7d4628" />
        </mesh>
        <mesh position={[0, 2.25, 0]} castShadow>
          <boxGeometry args={[1.95, 0.08, 0.46]} />
          <meshToonMaterial color="#7d4628" />
        </mesh>
        {/* Stacked pizza boxes */}
        {[0, 0.1, 0.2].map((by, i) => (
          <mesh key={i} position={[-0.45, 1.64 + by, 0]} castShadow>
            <boxGeometry args={[0.68, 0.08, 0.42]} />
            <meshToonMaterial color={i % 2 === 0 ? '#f5ebd8' : '#c93830'} />
          </mesh>
        ))}
        {/* Olive oil bottles & tomato tins */}
        {[0.18, 0.42, 0.66].map((bx, i) => (
          <mesh key={i} position={[bx, 1.74, 0]}>
            <cylinderGeometry args={[0.07, 0.075, 0.30, 10]} />
            <meshToonMaterial color={i === 1 ? '#d9382c' : '#6f9c3e'} />
          </mesh>
        ))}
        {/* Upper shelf copper pans */}
        {[-0.45, 0.15, 0.62].map((px, i) => (
          <mesh key={i} position={[px, 2.48, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.06, 14]} />
            <meshToonMaterial color="#d4803d" />
          </mesh>
        ))}
      </group>

      {/* Lush Potted Basil / Olive Plants flanking the counter */}
      <PottedPlant x={-2.38} z={2.05} t={t} seed={1} />
      <PottedPlant x={2.38} z={2.05} t={t} seed={3} />

      {/* Packed Animated Dining Booths on both wings */}
      <DiningBooth x={-5.4} z={1.4} t={t} seed={1} pieTex={tex.pie12} />
      <DiningBooth x={-5.4} z={3.5} t={t} seed={2} pieTex={tex.pie18} />
      <DiningBooth x={5.4} z={1.4} t={t} seed={3} pieTex={tex.pie18} />
      <DiningBooth x={5.4} z={3.5} t={t} seed={4} pieTex={tex.pie12} />

      {/* Hanging Brass Edison Lamps + Soft Golden Sunlit Shafts */}
      {[-1.7, 0.0, 1.7].map((lx) => (
        <group key={lx} position={[lx, 4.15, 2.05]}>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
            <meshToonMaterial color="#4a382b" />
          </mesh>
          <mesh>
            <coneGeometry args={[0.28, 0.22, 14]} />
            <meshToonMaterial color="#c9933b" />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshBasicMaterial color="#fff3b8" />
          </mesh>
          <mesh position={[0, -1.55, 0]} renderOrder={4}>
            <coneGeometry args={[1.05, 3.0, 18, 1, true]} />
            <meshBasicMaterial
              map={tex.warmShaft}
              color="#ffe8a8"
              transparent
              opacity={0.11}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* Drifting sunlit dust/flour motes */}
      <Motes count={24} t={t} />

      {/* Bright, cheerful, crisp daylight fill + warm rim lights */}
      <hemisphereLight args={['#fffaf0', '#d9a473', 1.15]} />
      <pointLight position={[0, 3.8, 3.6]} intensity={20} distance={18} decay={1.1} color="#fff2d6" />
      <pointLight position={[1.1, 2.2, 2.9]} intensity={11} distance={10} decay={1.2} color="#ffdc94" />
      <pointLight position={[-1.4, 2.5, 4.2]} intensity={9} distance={12} decay={1.2} color="#d9f0ff" />

      {/* Waist-height 0.62m Marble Prep Counter (matches COUNTER_SOLID!) */}
      <group position={[0, 0, 2.1]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.56, 0.88]} />
          <meshToonMaterial color="#8b4528" />
        </mesh>
        <mesh position={[0, 0.28, 0.445]}>
          <planeGeometry args={[3.78, 0.54]} />
          <meshBasicMaterial map={tex.counter} />
        </mesh>
        <mesh position={[0, 0.59, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.94, 0.06, 0.98]} />
          <meshToonMaterial color="#fff8eb" />
        </mesh>
      </group>

      {/* Sunlit Pizza Comparison Proof right on the counter (exact 1:1.5 radius ratio!) */}
      <PizzaDisc
        position={[p12ax, p12ay, 2.08]}
        radius={0.30}
        topTex={tex.pie12}
        glow={show12Badge || toStack > 0.1 ? 0.55 : 0.15}
        rotation={[0, toStack * 0.5 + t * 0.15, 0]}
      />
      <PizzaDisc
        position={[p12bx, p12by, 2.08]}
        radius={0.30}
        topTex={tex.pie12}
        glow={show12Badge || toStack > 0.1 ? 0.55 : 0.15}
        rotation={[0, -toStack * 0.5 - t * 0.15, 0]}
      />
      <PizzaDisc
        position={[p18x, p18y, 2.08]}
        radius={0.45}
        height={0.06}
        topTex={tex.pie18}
        glow={show18Badge || toStack > 0.1 ? 0.85 : 0.25}
        rotation={[0, t * 0.12, 0]}
      />

      {/* Crisp Floating Area Badges during proof beats */}
      {show12Badge && pop12Badge > 0.02 && (
        <mesh position={[-0.64, 1.06, 2.24]} scale={[pop12Badge * 0.88, pop12Badge * 0.38, 1]} renderOrder={6}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.badge226} />
        </mesh>
      )}
      {show18Badge && pop18Badge > 0.02 && (
        <mesh position={[0.68, 1.12, 2.24]} scale={[pop18Badge * 0.92, pop18Badge * 0.40, 1]} renderOrder={6}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.badge254} />
        </mesh>
      )}

      {/* Pulsing Bright Gold +28 in² Ring exposed when two 12s slide onto the 18"! */}
      {showDiff && diffPop > 0.02 && (
        <group position={[0, 0.70, 2.08]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.41, 0.52 + Math.sin(t * 9) * 0.025, 36]} />
            <meshBasicMaterial color="#ffd52e" side={THREE.DoubleSide} transparent opacity={0.9} />
          </mesh>
          {!showSlices && (
            <mesh position={[0, 0.46, 0.28]} scale={[diffPop * 0.96, diffPop * 0.42, 1]} renderOrder={6}>
              <planeGeometry args={[1, 1]} />
              <meshBasicMaterial map={tex.badgeDiff} />
            </mesh>
          )}
        </group>
      )}

      {/* Two Detailed Spinning Bonus Pepperoni Slices popping right above the counter! */}
      {showSlices && slicePop > 0.02 && (
        <group position={[0, 1.16, 2.08]}>
          {[-0.56, 0.56].map((sx, i) => (
            <group key={i} position={[sx, Math.sin(t * 4.5 + i * 2) * 0.06, 0]} rotation={[0.58, t * 2.2 + i * Math.PI, 0]} scale={slicePop * 0.88}>
              <mesh position={[0, 0.0, 0.25]} rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[0.055, 0.36, 4, 8]} />
                <meshToonMaterial color="#cf863e" emissive="#ffc14d" emissiveIntensity={0.28} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 1.0, 0.16]}>
                <cylinderGeometry args={[0.0, 0.28, 0.52, 3]} />
                <meshToonMaterial color="#ffdb52" emissive="#ffbe33" emissiveIntensity={0.45} />
              </mesh>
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

      {/* Instant YES | NO binary comment banner */}
      {showYesNo && yesPop > 0.02 && (
        <mesh position={[0, 2.02, 2.15]} scale={[yesPop * 1.88, yesPop * 0.47, 1]} renderOrder={6}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.yesNo} transparent depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

export const SetAfter: React.FC<P> = () => null;
