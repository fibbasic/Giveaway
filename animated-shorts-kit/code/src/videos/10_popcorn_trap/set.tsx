// High-craft multi-layered dual-location 3D cinema set for 10_popcorn_trap:
// Built with 2.5D/3D depth layering, atmospheric perspective, fake volumetric light shafts,
// drifting dust motes, practical sconces, richly illustrated Canvas2D posters/curtains,
// an animated glass popcorn popper, velvet stanchions, AND a packed animated cinema crowd!
// Zero collisions with solids.ts / stage.ts / takes.ts (waist-height 0.62m counter preserved!).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {moodAt} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '10_popcorn_trap/voice.mp3',
  bed: '10_popcorn_trap/bed.mp3',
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
const backOut = (t: number) => {
  const c = cl(t);
  const k = 2.05;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---------- Canvas2D High-Craft Texture Builders (cached once via useMemo) ----------
function makeLobbyCarpetTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#470f18';
  g.fillRect(0, 0, 512, 512);
  // Subtle woven depth noise
  for (let i = 0; i < 400; i++) {
    g.fillStyle = i % 2 ? 'rgba(255,210,120,0.03)' : 'rgba(0,0,0,0.08)';
    g.fillRect((i * 73) % 512, (i * 137) % 512, 18, 4);
  }
  // Ornate Art-Deco sunburst medallions
  for (let y = 0; y <= 512; y += 128) {
    for (let x = 0; x <= 512; x += 128) {
      g.strokeStyle = '#c8922d';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(x, y - 52);
      g.lineTo(x + 52, y);
      g.lineTo(x, y + 52);
      g.lineTo(x - 52, y);
      g.closePath();
      g.stroke();
      g.strokeStyle = '#e6b85a';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, y - 34);
      g.lineTo(x + 34, y);
      g.lineTo(x, y + 34);
      g.lineTo(x - 34, y);
      g.closePath();
      g.stroke();
      g.fillStyle = '#6c1824';
      g.beginPath();
      g.arc(x, y, 14, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#d9a441';
      g.beginPath();
      g.arc(x, y, 5, 0, Math.PI * 2);
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  return tex;
}

function makeLobbyWallTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const bg = g.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#3a0b13');
  bg.addColorStop(0.55, '#641522');
  bg.addColorStop(1, '#340910');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 512);
  // Subtle pleated damask stripes
  for (let x = 0; x < 512; x += 32) {
    g.fillStyle = x % 64 === 0 ? 'rgba(255,215,150,0.045)' : 'rgba(0,0,0,0.12)';
    g.fillRect(x, 0, 26, 360);
  }
  // Art-Deco sunburst trim band
  g.fillStyle = '#d9a441';
  g.fillRect(0, 344, 512, 16);
  g.fillStyle = '#f7d883';
  g.fillRect(0, 348, 512, 4);
  // Deep mahogany wainscoting with double gold molding
  g.fillStyle = '#2d0c12';
  g.fillRect(0, 360, 512, 152);
  for (const px of [16, 272]) {
    g.fillStyle = '#3b1017';
    g.fillRect(px, 378, 224, 114);
    g.strokeStyle = '#c8922d';
    g.lineWidth = 4;
    g.strokeRect(px, 378, 224, 114);
    g.strokeStyle = 'rgba(255,220,140,0.35)';
    g.lineWidth = 2;
    g.strokeRect(px + 10, 388, 204, 94);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

function makePosterTex(title: string, sub: string, c1: string, c2: string, accent: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 384);
  gr.addColorStop(0, c1);
  gr.addColorStop(1, c2);
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 384);
  // Glowing stylized hero circle + silhouette lines
  g.fillStyle = accent;
  g.globalAlpha = 0.85;
  g.beginPath();
  g.arc(128, 172, 68, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 1;
  g.fillStyle = 'rgba(15,10,20,0.55)';
  g.beginPath();
  g.moveTo(0, 270);
  g.lineTo(75, 190);
  g.lineTo(140, 240);
  g.lineTo(205, 175);
  g.lineTo(256, 250);
  g.lineTo(256, 384);
  g.lineTo(0, 384);
  g.closePath();
  g.fill();
  // Poster border & typography
  g.strokeStyle = '#f5d27a';
  g.lineWidth = 8;
  g.strokeRect(8, 8, 240, 368);
  g.fillStyle = '#fff8e2';
  g.textAlign = 'center';
  g.font = 'bold 34px "Arial Black", Impact, sans-serif';
  g.fillText(title, 128, 64);
  g.fillStyle = accent;
  g.font = 'bold 20px Arial, sans-serif';
  g.fillText(sub, 128, 336);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLobbyMenuBoardTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#180c12';
  g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#f2be4d';
  g.lineWidth = 10;
  g.strokeRect(10, 10, 492, 300);
  g.textAlign = 'left';
  g.fillStyle = '#ffdf78';
  g.font = 'bold 32px "Arial Black", Impact, sans-serif';
  g.fillText('TONIGHT MENU', 135, 58);
  const items: [string, string][] = [
    ['GIANT POPCORN', '$12'],
    ['MEGA SODA', '$7'],
    ['MOVIE TICKET', '$12'],
    ['COMBO TRAP', '$19'],
  ];
  items.forEach(([k, v], i) => {
    const y = 118 + i * 48;
    g.fillStyle = '#fff1cf';
    g.font = 'bold 26px "Arial Black", Arial, sans-serif';
    g.textAlign = 'left';
    g.fillText(k, 40, y);
    g.fillStyle = i === 0 ? '#ff6c52' : '#ffe06b';
    g.textAlign = 'right';
    g.fillText(v, 472, y);
    g.fillStyle = 'rgba(255,215,130,0.2)';
    g.fillRect(40, y + 12, 432, 2);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNowShowingTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 320);
  gr.addColorStop(0, '#182442');
  gr.addColorStop(1, '#2d1220');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#f2be4d';
  g.lineWidth = 10;
  g.strokeRect(10, 10, 492, 300);
  g.textAlign = 'center';
  g.fillStyle = '#ffdf78';
  g.font = 'bold 34px "Arial Black", Impact, sans-serif';
  g.fillText('NOW SHOWING', 256, 62);
  g.fillStyle = '#ff6b57';
  g.font = 'bold 46px "Arial Black", Impact, sans-serif';
  g.fillText('BIG SCREEN', 256, 152);
  g.fillStyle = '#fff1cf';
  g.font = 'bold 28px "Arial Black", Arial, sans-serif';
  g.fillText('HALL 1  •  7:30 PM', 256, 214);
  g.fillStyle = '#75e6ff';
  g.font = 'bold 22px Arial, sans-serif';
  g.fillText('★  DOORS OPEN  ★', 256, 266);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMarqueeTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 240;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 240);
  gr.addColorStop(0, '#2e0d14');
  gr.addColorStop(1, '#18070b');
  g.fillStyle = gr;
  g.fillRect(0, 0, 1024, 240);
  g.strokeStyle = '#f5be4a';
  g.lineWidth = 14;
  g.strokeRect(12, 12, 1000, 216);
  for (let x = 32; x <= 992; x += 44) {
    for (const y of [24, 216]) {
      g.fillStyle = '#fff3b8';
      g.beginPath();
      g.arc(x, y, 7.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = '#ffe588';
  g.font = 'bold 88px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('CONCESSIONS', 512, 134);
  g.fillStyle = '#ff6b57';
  g.font = 'bold 34px "Arial Black", Arial, sans-serif';
  g.fillText('★  TICKETS $12  •  POPCORN $12  ★', 512, 188);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSnackCounterTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 280;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6c1722';
  g.fillRect(0, 0, 1024, 280);
  for (let x = 0; x < 1024; x += 64) {
    g.fillStyle = x % 128 === 0 ? '#912130' : '#59111a';
    g.fillRect(x, 18, 64, 236);
  }
  g.fillStyle = '#e6b24c';
  g.fillRect(0, 0, 1024, 22);
  g.fillRect(0, 250, 1024, 30);
  g.fillStyle = '#1b0d12';
  g.fillRect(282, 74, 460, 128);
  g.strokeStyle = '#f5c251';
  g.lineWidth = 8;
  g.strokeRect(282, 74, 460, 128);
  g.fillStyle = '#fff1c4';
  g.font = 'bold 54px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('SNACK BAR', 512, 158);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCurtainTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const g = c.getContext('2d')!;
  for (let x = 0; x < 256; x += 4) {
    const fold = Math.sin((x / 256) * Math.PI * 10);
    const r = Math.round(92 + fold * 38);
    const gr = Math.round(14 + fold * 8);
    const b = Math.round(24 + fold * 10);
    g.fillStyle = `rgb(${r},${gr},${b})`;
    g.fillRect(x, 0, 4, 512);
  }
  // Soft shadow bottom fade
  const sh = g.createLinearGradient(0, 0, 0, 512);
  sh.addColorStop(0, 'rgba(0,0,0,0.45)');
  sh.addColorStop(0.25, 'rgba(0,0,0,0)');
  sh.addColorStop(0.85, 'rgba(0,0,0,0.2)');
  sh.addColorStop(1, 'rgba(0,0,0,0.65)');
  g.fillStyle = sh;
  g.fillRect(0, 0, 256, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePopcornStripeTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  for (let x = 0; x < 512; x += 64) {
    g.fillStyle = (x / 64) % 2 === 0 ? '#d92f2f' : '#fff8ea';
    g.fillRect(x, 0, 64, 256);
  }
  g.fillStyle = '#fff2c2';
  g.beginPath();
  g.ellipse(256, 128, 120, 68, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#b91f1f';
  g.lineWidth = 10;
  g.stroke();
  g.fillStyle = '#b91f1f';
  g.font = 'bold 42px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('POPCORN', 256, 142);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBadgeTex(top: string, big: string, bg: string, fg = '#fff'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(6, 6, 308, 148);
  g.strokeStyle = '#181014';
  g.lineWidth = 12;
  g.strokeRect(6, 6, 308, 148);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.font = 'bold 34px "Arial Black", Arial, sans-serif';
  g.fillText(top, 160, 56);
  g.font = 'bold 68px "Arial Black", Impact, sans-serif';
  g.fillText(big, 160, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeScreenTex(mode: 'hollywood' | 'profit'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 460;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(512, 220, 40, 512, 230, 560);
  grad.addColorStop(0, mode === 'hollywood' ? '#2c4178' : '#183464');
  grad.addColorStop(1, '#080e20');
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 460);
  g.strokeStyle = mode === 'hollywood' ? '#f5be4a' : '#58dcff';
  g.lineWidth = 14;
  g.strokeRect(14, 14, 996, 432);

  g.textAlign = 'center';
  if (mode === 'hollywood') {
    g.fillStyle = '#ffe28a';
    g.font = 'bold 54px "Arial Black", Impact, sans-serif';
    g.fillText('WHERE YOUR $12 TICKET GOES', 512, 118);
    g.fillStyle = '#ff6b57';
    g.font = 'bold 116px "Arial Black", Impact, sans-serif';
    g.fillText('HOLLYWOOD', 512, 265);
    g.fillStyle = '#d9e6ff';
    g.font = 'bold 42px Arial, sans-serif';
    g.fillText('MOST OF THE CASH LEAVES THE THEATER ➔', 512, 365);
  } else {
    g.fillStyle = '#75e6ff';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('THE REAL POPCORN MATH', 512, 112);
    g.fillStyle = '#80c2ff';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('COST: < $1', 270, 250);
    g.fillStyle = '#ffdf5e';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('SELL: $12', 754, 250);
    g.fillStyle = '#ff614d';
    g.font = 'bold 56px "Arial Black", Impact, sans-serif';
    g.fillText('HUGE PROFIT JUMP!', 512, 368);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBuySneakTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 180;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d93c2b';
  g.fillRect(8, 12, 356, 156);
  g.strokeStyle = '#fff3c4';
  g.lineWidth = 10;
  g.strokeRect(8, 12, 356, 156);
  g.fillStyle = '#25608a';
  g.fillRect(404, 12, 356, 156);
  g.strokeStyle = '#fff3c4';
  g.lineWidth = 10;
  g.strokeRect(404, 12, 356, 156);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.font = 'bold 68px "Arial Black", Impact, sans-serif';
  g.fillText('BUY', 186, 114);
  g.fillText('SNEAK', 582, 114);
  g.fillStyle = '#ffd966';
  g.font = 'bold 34px "Arial Black", sans-serif';
  g.fillText('OR', 384, 102);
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
  v.addColorStop(0, `rgba(${r},${gr},${b},0.85)`);
  v.addColorStop(0.55, `rgba(${r},${gr},${b},0.32)`);
  v.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  g.fillStyle = v;
  g.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- Reusable Hero Popcorn Tub ----------
const PopcornTub: React.FC<{
  position: [number, number, number];
  scale?: number;
  stripeTex: THREE.CanvasTexture;
  glow?: number;
}> = ({position, scale = 1, stripeTex, glow = 0}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.25, 0.17, 0.56, 24]} />
      <meshToonMaterial map={stripeTex} emissive="#ffbe55" emissiveIntensity={glow * 0.22} />
    </mesh>
    {[
      [0, 0.62, 0, 0.16],
      [-0.12, 0.57, 0.08, 0.11],
      [0.12, 0.58, 0.06, 0.11],
      [-0.08, 0.59, -0.1, 0.105],
      [0.1, 0.56, -0.09, 0.11],
      [0, 0.72, 0.02, 0.11],
    ].map(([kx, ky, kz, kr], i) => (
      <mesh key={i} position={[kx, ky, kz]} castShadow>
        <sphereGeometry args={[kr, 12, 12]} />
        <meshToonMaterial color={i % 2 === 0 ? '#ffe16b' : '#fff2b2'} emissive="#ffd859" emissiveIntensity={glow * 0.3} />
      </mesh>
    ))}
  </group>
);

// ---------- Floating Dust Motes in Volumetric Light Shafts ----------
const DustMotes: React.FC<{count: number; xSpan: number; yMin: number; yMax: number; zMin: number; zMax: number; t: number; color: string; seed: number}> = ({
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
      const px = rx + Math.sin(t * 0.65 + i * 1.9) * 0.25;
      const py = ry0 + Math.cos(t * 0.5 + i * 2.3) * 0.18;
      const sc = 0.02 + hash(seed + i * 5.9) * 0.026;
      return (
        <mesh key={i} position={[px, py, rz]} scale={sc}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial color={color} transparent opacity={0.42 + 0.25 * Math.sin(t * 2.2 + i)} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      );
    })}
  </group>
);

// ---------- Packed Tiered Cinema Crowd Bank (animated breathing + head bobs + popcorn tubs!) ----------
const JACKETS = ['#2d4066', '#4a2b3f', '#2c544e', '#5e3c28', '#383f52', '#6a2d33', '#3b4f6e'];
const SKIN_TONES = ['#e7c3a8', '#c6936c', '#f2d9c2', '#9c6c4a', '#d9b08e'];
const HAIR_TONES = ['#1f1614', '#3d281c', '#6e4726', '#2a2428', '#8a6c48'];

const CrowdSeatRow: React.FC<{xStart: number; count: number; z: number; yStep: number; t: number; rowSeed: number; occupiedMask?: number}> = ({
  xStart,
  count,
  z,
  yStep,
  t,
  rowSeed,
}) => (
  <group position={[0, yStep, 0]}>
    {/* Tiered riser deck */}
    <mesh position={[xStart + ((count - 1) * 0.86) / 2, -yStep / 2 - 0.01, z]} receiveShadow>
      <boxGeometry args={[count * 0.88 + 0.25, Math.max(0.06, yStep), 1.15]} />
      <meshStandardMaterial color="#121a34" roughness={0.95} />
    </mesh>
    {/* Subtle glowing red step safety strip on aisle edge */}
    <mesh position={[xStart > 0 ? xStart - 0.48 : xStart + (count - 1) * 0.86 + 0.48, 0.04, z + 0.45]}>
      <boxGeometry args={[0.08, 0.05, 0.24]} />
      <meshBasicMaterial color="#ff5c47" />
    </mesh>
    {Array.from({length: count}).map((_, i) => {
      const idx = rowSeed * 17 + i;
      const occupied = hash(idx * 2.13) > 0.14; // ~86% FULL packed house!
      const bob = Math.sin(t * (1.2 + hash(idx * 4.1) * 0.8) + idx * 1.3) * 0.024;
      const turn = Math.sin(t * 0.55 + idx * 2.7) * 0.18;
      const hasPop = hash(idx * 6.7) > 0.42;
      const jCol = JACKETS[idx % JACKETS.length];
      const sCol = SKIN_TONES[idx % SKIN_TONES.length];
      const hCol = HAIR_TONES[idx % HAIR_TONES.length];
      const headScale = 0.92 + hash(idx * 9.3) * 0.16;
      return (
        <group key={i} position={[xStart + i * 0.86, 0, z]}>
          {/* Plush red seat cushion & backrest */}
          <mesh position={[0, 0.36, 0]} castShadow>
            <boxGeometry args={[0.72, 0.16, 0.54]} />
            <meshToonMaterial color="#8f1e2c" />
          </mesh>
          <mesh position={[0, 0.72, -0.22]} castShadow>
            <boxGeometry args={[0.72, 0.68, 0.14]} />
            <meshToonMaterial color="#701622" />
          </mesh>
          <mesh position={[-0.37, 0.5, 0]}>
            <boxGeometry args={[0.07, 0.3, 0.48]} />
            <meshToonMaterial color="#251922" />
          </mesh>
          <mesh position={[0.37, 0.5, 0]}>
            <boxGeometry args={[0.07, 0.3, 0.48]} />
            <meshToonMaterial color="#251922" />
          </mesh>
          {/* Seated animated moviegoer silhouette lit softly by blue screen bounce! */}
          {occupied && (
            <group position={[0, bob, 0.02]} rotation={[0, turn, 0]}>
              {/* Shoulders / torso */}
              <mesh position={[0, 0.66, 0]} castShadow>
                <capsuleGeometry args={[0.17, 0.24, 6, 10]} />
                <meshToonMaterial color={jCol} emissive="#2a4f8f" emissiveIntensity={0.18} />
              </mesh>
              {/* Head */}
              <mesh position={[0, 1.03, 0.01]} scale={headScale} castShadow>
                <sphereGeometry args={[0.15, 12, 12]} />
                <meshToonMaterial color={sCol} emissive="#5c8ae6" emissiveIntensity={0.16} />
              </mesh>
              {/* Hair dome / cap silhouette */}
              <mesh position={[0, 1.11, -0.02]} scale={[headScale * 1.04, headScale * 0.72, headScale * 1.04]}>
                <sphereGeometry args={[0.152, 10, 10]} />
                <meshToonMaterial color={hCol} />
              </mesh>
              {/* Tiny glowing popcorn bucket resting in lap */}
              {hasPop && (
                <group position={[0.14, 0.61, 0.2]}>
                  <mesh>
                    <cylinderGeometry args={[0.075, 0.055, 0.16, 10]} />
                    <meshToonMaterial color="#d92f2f" />
                  </mesh>
                  <mesh position={[0, 0.09, 0]}>
                    <sphereGeometry args={[0.068, 8, 8]} />
                    <meshToonMaterial color="#ffe57a" emissive="#ffd859" emissiveIntensity={0.22} />
                  </mesh>
                </group>
              )}
            </group>
          )}
        </group>
      );
    })}
  </group>
);

// ---------- Retro Glass Popcorn Machine (animated popping kernels!) ----------
const PopcornMachine: React.FC<{position: [number, number, number]; t: number}> = ({position, t}) => (
  <group position={position}>
    {/* Red vintage cabinet base */}
    <mesh position={[0, 0.44, 0]} castShadow>
      <boxGeometry args={[0.78, 0.88, 0.68]} />
      <meshToonMaterial color="#b22328" />
    </mesh>
    <mesh position={[0, 0.44, 0.345]}>
      <boxGeometry args={[0.62, 0.68, 0.02]} />
      <meshToonMaterial color="#d9a441" />
    </mesh>
    {/* Warm glowing glass kettle chamber */}
    <mesh position={[0, 1.24, 0]}>
      <boxGeometry args={[0.72, 0.76, 0.62]} />
      <meshBasicMaterial color="#ffe8a3" transparent opacity={0.28} depthWrite={false} />
    </mesh>
    {/* Gold corner posts */}
    {[
      [-0.35, -0.3],
      [0.35, -0.3],
      [-0.35, 0.3],
      [0.35, 0.3],
    ].map(([px, pz], i) => (
      <mesh key={i} position={[px, 1.24, pz]}>
        <boxGeometry args={[0.05, 0.78, 0.05]} />
        <meshToonMaterial color="#e0aa3e" />
      </mesh>
    ))}
    {/* Red marquee dome roof */}
    <mesh position={[0, 1.72, 0]} castShadow>
      <boxGeometry args={[0.84, 0.22, 0.74]} />
      <meshToonMaterial color="#c9282d" />
    </mesh>
    <pointLight position={[0, 1.32, 0.2]} intensity={4.5} distance={4.5} color="#ffd578" />
    {/* Pile of golden popcorn at bottom */}
    <mesh position={[0, 0.96, 0]}>
      <boxGeometry args={[0.64, 0.16, 0.54]} />
      <meshToonMaterial color="#ffe06b" emissive="#ffd859" emissiveIntensity={0.28} />
    </mesh>
    {/* Animated bouncing popping kernels inside glass */}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const ph = (t * 2.1 + i * 0.37) % 1;
      const ky = 1.04 + Math.sin(ph * Math.PI) * (0.28 + (i % 3) * 0.11);
      const kx = Math.sin(i * 2.4 + t * 1.4) * 0.18;
      const kz = Math.cos(i * 1.9 + t * 1.1) * 0.14;
      return (
        <mesh key={i} position={[kx, ky, kz]}>
          <sphereGeometry args={[0.036, 6, 6]} />
          <meshBasicMaterial color="#fff4bd" />
        </mesh>
      );
    })}
  </group>
);

// ---------- Velvet Stanchion Post ----------
const Stanchion: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.03, 0]}>
      <cylinderGeometry args={[0.18, 0.2, 0.06, 14]} />
      <meshToonMaterial color="#e0aa3e" />
    </mesh>
    <mesh position={[0, 0.42, 0]} castShadow>
      <cylinderGeometry args={[0.035, 0.035, 0.78, 10]} />
      <meshToonMaterial color="#e6b650" />
    </mesh>
    <mesh position={[0, 0.82, 0]}>
      <sphereGeometry args={[0.065, 10, 10]} />
      <meshToonMaterial color="#f5cf73" />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f}) => {
  const t = f / 30;
  const kMood = moodAt(f);

  const tex = useMemo(
    () => ({
      carpet: makeLobbyCarpetTex(),
      lobbyWall: makeLobbyWallTex(),
      marquee: makeMarqueeTex(),
      menuBoard: makeLobbyMenuBoardTex(),
      nowShowing: makeNowShowingTex(),
      counter: makeSnackCounterTex(),
      curtain: makeCurtainTex(),
      stripe: makePopcornStripeTex(),
      poster1: makePosterTex('MIDNIGHT', 'NOW PLAYING', '#1f2c59', '#6e2842', '#ffd166'),
      poster2: makePosterTex('GALAXY 9', 'IMAX 3D', '#0f294a', '#245c7a', '#70e4ff'),
      poster3: makePosterTex('HEIST', 'COMING SOON', '#3a1426', '#7d2424', '#ff7b54'),
      poster4: makePosterTex('NOIR', 'LATE SHOW', '#1b1d33', '#3b2645', '#f5c25b'),
      badge12: makeBadgeTex('POPCORN', '$12', '#d92f2f'),
      badgeTicket: makeBadgeTex('TICKET', '$12', '#e0a024', '#1a1208'),
      badgeCost: makeBadgeTex('REAL COST', '<$1', '#2a7cc7'),
      badgeSell: makeBadgeTex('YOU PAY', '$12', '#e6a825', '#1a1208'),
      scrHollywood: makeScreenTex('hollywood'),
      scrProfit: makeScreenTex('profit'),
      buySneak: makeBuySneakTex(),
      warmShaft: makeShaftTex(255, 224, 152),
      coolShaft: makeShaftTex(165, 210, 255),
    }),
    []
  );

  // Profit tower rockets sky-high on "That's a huge profit jump!" (19.65s)
  const profitRise = t >= 19.65 ? backOut((t - 19.65) / 0.55) : 0;
  const sellHeight = 0.42 + profitRise * 2.45;
  const inHollywood = t >= 5.99 && t < 9.76;
  const inAuditReveal = t >= 15.38 && t < 21.68;
  const showBuySneak = t >= 24.69 && t < 29.85;
  const buyPop = showBuySneak ? backOut((t - 24.69) / 0.25) : 0;
  const popcornPulse = (t >= 9.76 && t < 13.0) || (t >= 21.68 && t < 24.5) ? 1 + Math.sin(t * 7) * 0.04 : 1;

  return (
    <>
      {/* ================================================================= */}
      {/* LOCATION A: RICH ART-DECO CINEMA CONCESSION LOBBY (x = 0)         */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Ornate diamond carpet floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial map={tex.carpet} roughness={0.9} />
        </mesh>
        {/* Back wall (Layer 1 — deep velvet with gold wainscoting) */}
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        {/* Left & right angled side walls for rich parallax */}
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        {/* Coffered ceiling */}
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#24080e" />
        </mesh>
        {[-3.2, 0, 3.2].map((cx) => (
          <mesh key={cx} position={[cx, 5.38, 2.0]}>
            <boxGeometry args={[0.28, 0.24, 9.5]} />
            <meshToonMaterial color="#420f17" />
          </mesh>
        ))}

        {/* Layer 2: Fluted Art-Deco Pillars framing the back wall depth */}
        {[-6.2, -3.1, 3.1, 6.2].map((px) => (
          <group key={px} position={[px, 0, -1.18]}>
            <mesh position={[0, 2.7, 0]} castShadow>
              <boxGeometry args={[0.52, 5.4, 0.42]} />
              <meshToonMaterial color="#471019" />
            </mesh>
            <mesh position={[0, 2.7, 0.215]}>
              <boxGeometry args={[0.14, 5.1, 0.04]} />
              <meshToonMaterial color="#d9a441" />
            </mesh>
            {/* Glowing pillar sconce + warm light halo */}
            <mesh position={[0, 2.4, 0.28]}>
              <cylinderGeometry args={[0.11, 0.16, 0.34, 10]} />
              <meshBasicMaterial color="#ffe7a6" />
            </mesh>
          </group>
        ))}

        {/* Back-lit Movie Poster Lightboxes (true layered story detail!) */}
        {[
          [-4.65, tex.poster1],
          [4.65, tex.poster2],
        ].map(([px, pTex], i) => (
          <group key={i} position={[px as number, 1.95, -1.32]}>
            <mesh>
              <boxGeometry args={[1.65, 2.35, 0.1]} />
              <meshToonMaterial color="#d9a441" />
            </mesh>
            <mesh position={[0, 0, 0.06]}>
              <planeGeometry args={[1.46, 2.15]} />
              <meshBasicMaterial map={pTex as THREE.CanvasTexture} />
            </mesh>
          </group>
        ))}

        {/* Side wall poster frames for depth during pans */}
        {[
          [-8.65, 2.6, Math.PI / 2, tex.poster3],
          [8.65, 2.6, -Math.PI / 2, tex.poster4],
        ].map(([px, pz, ry, pTex], i) => (
          <mesh key={i} position={[px as number, 2.1, pz as number]} rotation={[0, ry as number, 0]}>
            <planeGeometry args={[1.5, 2.2]} />
            <meshBasicMaterial map={pTex as THREE.CanvasTexture} />
          </mesh>
        ))}

        {/* Glowing Tonight Menu + symmetrical Now Showing board behind counter */}
        <mesh position={[-1.4, 2.08, -1.32]}>
          <planeGeometry args={[2.1, 1.32]} />
          <meshBasicMaterial map={tex.menuBoard} />
        </mesh>
        <mesh position={[1.4, 2.08, -1.32]}>
          <planeGeometry args={[2.1, 1.32]} />
          <meshBasicMaterial map={tex.nowShowing} />
        </mesh>

        {/* Overhead Marquee Sign (high at y=3.65 so zero head occlusion!) */}
        <mesh position={[0, 3.65, -1.25]}>
          <planeGeometry args={[7.2, 1.55]} />
          <meshBasicMaterial map={tex.marquee} />
        </mesh>

        {/* Hanging Brass Pendant Lamps + Volumetric Warm Cones (mobile-safe additive!) */}
        {[-1.8, 0.0, 1.8].map((lx) => (
          <group key={lx} position={[lx, 4.15, 2.05]}>
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
              <meshToonMaterial color="#d9a441" />
            </mesh>
            <mesh>
              <coneGeometry args={[0.32, 0.24, 14]} />
              <meshToonMaterial color="#d9a441" />
            </mesh>
            <mesh position={[0, -0.1, 0]}>
              <sphereGeometry args={[0.1, 10, 10]} />
              <meshBasicMaterial color="#fff1be" />
            </mesh>
            {/* Soft fake volumetric light shaft descending onto counter */}
            <mesh position={[0, -1.55, 0]} renderOrder={4}>
              <coneGeometry args={[1.05, 3.0, 18, 1, true]} />
              <meshBasicMaterial
                map={tex.warmShaft}
                color="#ffe4a3"
                transparent
                opacity={0.14}
                side={THREE.DoubleSide}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        ))}

        {/* Drifting golden lobby dust motes */}
        <DustMotes count={24} xSpan={7.5} yMin={0.9} yMax={3.8} zMin={0.2} zMax={4.2} t={t} color="#ffe9b0" seed={11} />

        {/* Retro Glass Popcorn Machine behind-left (animated popping kernels!) */}
        <PopcornMachine position={[-2.35, 0, 0.35]} t={t} />
        {/* Velvet rope stanchions framing the counter flanks (clear of camera/characters!) */}
        <Stanchion position={[-2.65, 0, 2.7]} />
        <Stanchion position={[2.65, 0, 2.7]} />

        {/* Warm layered lobby lights */}
        <pointLight position={[0, 3.6, 3.4]} intensity={16} distance={16} decay={1.2} color="#ffd99a" />
        <pointLight position={[1.1, 2.1, 2.9]} intensity={9} distance={9} decay={1.4} color="#ffcf78" />
        <pointLight position={[-3.2, 2.5, 0.5]} intensity={6} distance={10} decay={1.4} color="#ffaa66" />

        {/* Snack Bar Counter (waist height y=0..0.62 — matches COUNTER_SOLID!) */}
        <group position={[0, 0, 2.1]}>
          <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 0.56, 0.88]} />
            <meshToonMaterial color="#6c1722" />
          </mesh>
          <mesh position={[0, 0.28, 0.445]}>
            <planeGeometry args={[3.78, 0.54]} />
            <meshBasicMaterial map={tex.counter} />
          </mesh>
          <mesh position={[0, 0.59, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.94, 0.06, 0.98]} />
            <meshToonMaterial color="#f5e6c8" />
          </mesh>
        </group>

        {/* Giant Hero Popcorn Tub ($12) on 0.62m counter */}
        <PopcornTub position={[-0.45, 0.62, 2.08]} scale={1.08 * popcornPulse} stripeTex={tex.stripe} glow={1} />
        <mesh position={[-0.45, 0.98, 2.42]}>
          <planeGeometry args={[0.58, 0.29]} />
          <meshBasicMaterial map={tex.badge12} />
        </mesh>

        {/* Soda Cup (left of popcorn) */}
        <group position={[-1.32, 0.62, 2.08]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.125, 0.09, 0.44, 18]} />
            <meshToonMaterial color="#25608a" />
          </mesh>
          <mesh position={[0, 0.46, 0]}>
            <cylinderGeometry args={[0.14, 0.135, 0.045, 18]} />
            <meshToonMaterial color="#f5f5f5" />
          </mesh>
          <mesh position={[0.02, 0.57, 0]} rotation={[0, 0, -0.18]}>
            <cylinderGeometry args={[0.014, 0.014, 0.26, 8]} />
            <meshToonMaterial color="#ff5442" />
          </mesh>
        </group>

        {/* Golden $12 Movie Ticket Stand (x=0.38 keeps banker face clear!) */}
        <group position={[0.38, 0.62, 2.15]}>
          <mesh position={[0, 0.15, 0]} rotation={[-0.12, -0.06, 0]}>
            <planeGeometry args={[0.58, 0.29]} />
            <meshBasicMaterial map={tex.badgeTicket} />
          </mesh>
        </group>

        {/* Pop-in BUY vs SNEAK binary prompt banner */}
        {showBuySneak && buyPop > 0.02 && (
          <mesh position={[0, 2.12, 2.15]} scale={[buyPop * 2.15, buyPop * 0.52, 1]} renderOrder={6}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial map={tex.buySneak} transparent depthWrite={false} />
          </mesh>
        )}
      </group>

      {/* ================================================================= */}
      {/* LOCATION B: PACKED GRAND THEATER AUDITORIUM (x = 32)              */}
      {/* ================================================================= */}
      <group position={[32, 0, 0]}>
        {/* Deep midnight carpet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial color="#0d152b" roughness={0.95} />
        </mesh>
        {/* Center red aisle runner guiding eyes straight to screen & profit bars */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 3.6]} receiveShadow>
          <planeGeometry args={[3.8, 10.5]} />
          <meshStandardMaterial color="#591220" roughness={0.92} />
        </mesh>
        {/* Gold aisle trim strips */}
        {[-1.92, 1.92].map((ax) => (
          <mesh key={ax} rotation={[-Math.PI / 2, 0, 0]} position={[ax, 0.012, 3.6]}>
            <planeGeometry args={[0.08, 10.5]} />
            <meshBasicMaterial color="#e6b650" />
          </mesh>
        ))}

        {/* Acoustic midnight walls */}
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshStandardMaterial color="#0a1022" roughness={0.95} />
        </mesh>
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshStandardMaterial color="#0d152d" roughness={0.95} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshStandardMaterial color="#0d152d" roughness={0.95} />
        </mesh>
        {/* Ceiling */}
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#060914" />
        </mesh>

        {/* Ornate Grand Velvet Proscenium Curtains framing the Silver Screen! */}
        <mesh position={[-5.45, 2.85, -1.16]}>
          <planeGeometry args={[2.1, 5.6]} />
          <meshToonMaterial map={tex.curtain} />
        </mesh>
        <mesh position={[5.45, 2.85, -1.16]}>
          <planeGeometry args={[2.1, 5.6]} />
          <meshToonMaterial map={tex.curtain} />
        </mesh>
        <mesh position={[0, 5.2, -1.14]}>
          <planeGeometry args={[12.8, 0.9]} />
          <meshToonMaterial map={tex.curtain} />
        </mesh>
        {/* Glowing blue/amber wall sconce uplights for cinematic depth */}
        {[-7.2, 7.2].map((wx) =>
          [0.8, 3.0].map((wz) => (
            <mesh key={`${wx}-${wz}`} position={[wx, 2.25, wz]}>
              <cylinderGeometry args={[0.1, 0.16, 0.36, 10]} />
              <meshBasicMaterial color="#87beff" />
            </mesh>
          ))
        )}

        {/* Giant Silver Screen on back wall */}
        <mesh position={[0, 3.15, -1.32]}>
          <planeGeometry args={[9.0, 4.0]} />
          <meshBasicMaterial map={inHollywood ? tex.scrHollywood : tex.scrProfit} />
        </mesh>

        {/* PACKED TIERED AUDIENCE (~30 animated moviegoers!) framing left & right wings (center aisle wide open!) */}
        <CrowdSeatRow xStart={-5.65} count={4} z={0.45} yStep={0.0} t={t} rowSeed={1} />
        <CrowdSeatRow xStart={-5.65} count={4} z={1.65} yStep={0.18} t={t} rowSeed={2} />
        <CrowdSeatRow xStart={-5.65} count={4} z={2.85} yStep={0.36} t={t} rowSeed={3} />
        <CrowdSeatRow xStart={-5.65} count={4} z={4.05} yStep={0.54} t={t} rowSeed={4} />

        <CrowdSeatRow xStart={3.05} count={4} z={0.45} yStep={0.0} t={t} rowSeed={5} />
        <CrowdSeatRow xStart={3.05} count={4} z={1.65} yStep={0.18} t={t} rowSeed={6} />
        <CrowdSeatRow xStart={3.05} count={4} z={2.85} yStep={0.36} t={t} rowSeed={7} />
        <CrowdSeatRow xStart={3.05} count={4} z={4.05} yStep={0.54} t={t} rowSeed={8} />

        {/* Cool projector spotlight + layered volumetric shaft + drifting dust motes */}
        <pointLight position={[0, 3.8, 2.8]} intensity={inAuditReveal ? 14 : 11} distance={18} decay={1.2} color="#8ab8ff" />
        <pointLight position={[0, 1.8, 2.2]} intensity={7} distance={9} decay={1.4} color="#ffd885" />
        <spotLight position={[0, 4.9, 5.8]} angle={0.52} penumbra={0.85} intensity={42 * Math.max(0.55, kMood)} distance={16} color="#b7d5ff" />
        <mesh position={[0, 3.8, 1.85]} rotation={[1.28, 0, 0]} renderOrder={5}>
          <coneGeometry args={[2.3, 6.4, 24, 1, true]} />
          <meshBasicMaterial
            map={tex.coolShaft}
            color="#a9d0ff"
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <DustMotes count={30} xSpan={8.5} yMin={1.0} yMax={4.5} zMin={-0.6} zMax={4.8} t={t} color="#cbe4ff" seed={37} />

        {/* Center-stage Hero Popcorn Tub + Animated 3D Profit Bar Chart! */}
        <PopcornTub position={[0, 0.0, 1.15]} scale={1.32} stripeTex={tex.stripe} glow={inAuditReveal ? 1.25 : 0.65} />

        {/* <$1 COST tiny stub bar (left) */}
        <group position={[-0.95, 0, 1.6]}>
          <mesh position={[0, 0.19, 0]} castShadow>
            <boxGeometry args={[0.72, 0.38, 0.56]} />
            <meshToonMaterial color="#3083d1" emissive="#2a7cc7" emissiveIntensity={0.38} />
          </mesh>
          <mesh position={[0, 0.58, 0.32]}>
            <planeGeometry args={[0.76, 0.38]} />
            <meshBasicMaterial map={tex.badgeCost} />
          </mesh>
        </group>

        {/* $12 SELL giant towering bar (right — rockets up on "huge profit jump!"!) */}
        <group position={[0.95, 0, 1.6]}>
          <mesh position={[0, sellHeight / 2, 0]} castShadow>
            <boxGeometry args={[0.76, sellHeight, 0.56]} />
            <meshToonMaterial color="#f5b832" emissive="#ffbf38" emissiveIntensity={0.38 + profitRise * 0.45} />
          </mesh>
          <mesh position={[0, sellHeight + 0.24, 0.32]}>
            <planeGeometry args={[0.84, 0.42]} />
            <meshBasicMaterial map={tex.badgeSell} />
          </mesh>
        </group>
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
