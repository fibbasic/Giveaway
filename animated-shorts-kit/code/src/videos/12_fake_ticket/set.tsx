// 12_fake_ticket 3D World: Golden-hour weathered cobblestone street, brick BAKERY / APOTHECARY / POST storefronts,
// boxy 1984 weathered sedans, analog parking meters, faded orange JUNE 1983 ticket, and chunky $500 steel wheel boot.
// Preserves the animated-shorts-kit calibrated lighting rig (zero extra floodlights, zero additive haze planes!).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Meter} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '12_fake_ticket/voice.mp3',
  bed: '12_fake_ticket/bed.mp3',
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
  const k = 1.6;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};

// Seeded deterministic PRNG for consistent weathered textures across all render chunks
const mkRand = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807 + 11) % 2147483647;
    return s / 2147483647;
  };
};

// ---------- Procedural Canvas Textures (zero async network races!) ----------
function makeCobbleTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const rnd = mkRand(8401);

  // Cool slate-cobalt mortar base so shadows read cool against golden sun
  g.fillStyle = '#47434b';
  g.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 10;
  const rh = 512 / rows;
  const cw = 512 / cols;
  const palette = ['#8f7e69', '#827462', '#9b8972', '#786e64', '#8e8170', '#6f6760', '#a39179'];

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + off + 3;
      const y = r * rh + 3;
      const w = cw - 6;
      const h = rh - 6;
      g.fillStyle = palette[Math.floor(rnd() * palette.length)];
      g.beginPath();
      g.roundRect(x, y, w, h, 4);
      g.fill();

      // Subtle warm highlight lip on top edge + cool bevel underneath
      g.fillStyle = 'rgba(255, 232, 198, 0.16)';
      g.fillRect(x + 2, y + 2, w - 4, 4);
      g.fillStyle = 'rgba(28, 28, 42, 0.22)';
      g.fillRect(x + 2, y + h - 5, w - 4, 4);
    }
  }

  // Subtle grime & dust speckle
  for (let i = 0; i < 650; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(30,26,34,0.08)' : 'rgba(240,224,196,0.06)';
    g.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 4, 2 + rnd() * 3);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(22, 4.4);
  t.anisotropy = 4;
  return t;
}

function makeFlagstoneTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const rnd = mkRand(8402);

  g.fillStyle = '#5c5552';
  g.fillRect(0, 0, 512, 512);

  const rows = 4;
  const cols = 4;
  const rh = 512 / rows;
  const cw = 512 / cols;
  const tones = ['#b5a58d', '#ab9b85', '#beb098', '#9f917d', '#b2a18a'];

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.35);
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + off + 4;
      const y = r * rh + 4;
      const w = cw - 8;
      const h = rh - 8;
      g.fillStyle = tones[Math.floor(rnd() * tones.length)];
      g.beginPath();
      g.roundRect(x, y, w, h, 3);
      g.fill();

      g.fillStyle = 'rgba(255, 240, 210, 0.14)';
      g.fillRect(x + 2, y + 2, w - 4, 5);
      g.fillStyle = 'rgba(42, 34, 46, 0.16)';
      g.fillRect(x + 2, y + h - 6, w - 4, 5);
    }
  }

  for (let i = 0; i < 420; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(50,40,36,0.06)' : 'rgba(245,232,210,0.06)';
    g.fillRect(rnd() * 512, rnd() * 512, 3 + rnd() * 5, 2 + rnd() * 3);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(16, 1.5);
  t.anisotropy = 4;
  return t;
}

function makeBrickWallTex(base: string, dark: string, light: string, seed: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  const rnd = mkRand(seed);

  g.fillStyle = '#9c8c78';
  g.fillRect(0, 0, 512, 512);

  const rows = 20;
  const cols = 10;
  const rh = 512 / rows;
  const cw = 512 / cols;
  const shades = [base, dark, light, base];

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      g.fillStyle = shades[Math.floor(rnd() * shades.length)];
      g.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }
  for (let i = 0; i < 500; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(30,22,20,0.07)' : 'rgba(255,235,205,0.05)';
    g.fillRect(rnd() * 512, rnd() * 512, 4 + rnd() * 10, 3 + rnd() * 6);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1.5, 2.2);
  t.anisotropy = 4;
  return t;
}

function makeFasciaSignTex(text: string, bg: string, fg: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const g = c.getContext('2d')!;

  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 112);
  g.strokeStyle = fg;
  g.lineWidth = 6;
  g.strokeRect(8, 8, 496, 96);
  g.strokeStyle = '#1f1722';
  g.lineWidth = 3;
  g.strokeRect(2, 2, 508, 108);

  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let fs = 64;
  g.font = `900 ${fs}px Georgia, "Times New Roman", serif`;
  while (g.measureText(text).width > 450 && fs > 24) {
    fs -= 2;
    g.font = `900 ${fs}px Georgia, "Times New Roman", serif`;
  }
  g.fillText(text, 256, 58);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeAwningTex(colA: string, colB: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  const stripes = 12;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? colA : colB;
    g.fillRect(i * sw, 0, sw, 256);
  }
  g.fillStyle = 'rgba(28, 20, 26, 0.14)';
  g.fillRect(0, 212, 512, 44);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Faithful procedural replica of the user's faded orange creased "JUNE 1983" parking slip!
function makeTicketFrontTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const g = c.getContext('2d')!;

  // Sun-bleached weathered orange slip base
  const gr = g.createLinearGradient(0, 0, 384, 512);
  gr.addColorStop(0, '#e37e3c');
  gr.addColorStop(0.45, '#e88b49');
  gr.addColorStop(0.75, '#d67032');
  gr.addColorStop(1, '#c86429');
  g.fillStyle = gr;
  g.fillRect(0, 0, 384, 512);

  // Subtle folded cross creases matching the macro reference photo
  g.strokeStyle = 'rgba(92, 36, 14, 0.35)';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, 258);
  g.lineTo(384, 248);
  g.moveTo(196, 0);
  g.lineTo(188, 512);
  g.stroke();
  g.strokeStyle = 'rgba(255, 224, 188, 0.28)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, 262);
  g.lineTo(384, 252);
  g.moveTo(200, 0);
  g.lineTo(192, 512);
  g.stroke();

  // Printed violation form header lines
  g.strokeStyle = 'rgba(42, 26, 22, 0.55)';
  g.lineWidth = 3;
  g.strokeRect(26, 26, 332, 62);
  g.fillStyle = 'rgba(38, 22, 18, 0.72)';
  g.font = 'bold 22px "Courier New", monospace';
  g.textAlign = 'center';
  g.fillText('CITY PARKING VIOLATION', 192, 65);

  // Bold hand-scrawled marker "JUNE 1983"
  g.save();
  g.translate(192, 198);
  g.rotate(-0.08);
  g.fillStyle = '#241b1a';
  g.font = 'bold 64px "Arial Black", Impact, sans-serif';
  g.fillText('JUNE 1983', 0, 0);
  g.restore();

  // Faded fine-print lines below wiper fold
  g.fillStyle = 'rgba(48, 24, 18, 0.45)';
  for (let i = 0; i < 6; i++) {
    g.fillRect(42, 298 + i * 28, 300 - (i % 3) * 44, 6);
  }
  g.fillStyle = 'rgba(38, 22, 18, 0.75)';
  g.font = 'bold 28px "Courier New", monospace';
  g.fillText('FINE: $25.00', 192, 478);

  // Worn edge border
  g.strokeStyle = '#6c3218';
  g.lineWidth = 6;
  g.strokeRect(3, 3, 378, 506);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeTicketBackTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const g = c.getContext('2d')!;

  g.fillStyle = '#e7c9a6';
  g.fillRect(0, 0, 384, 512);
  g.strokeStyle = '#703d24';
  g.lineWidth = 8;
  g.strokeRect(4, 4, 376, 504);

  // Dramatic red "FAKE!" rubber stamp across the flipped back!
  g.save();
  g.translate(192, 210);
  g.rotate(-0.18);
  g.strokeStyle = '#b9261d';
  g.lineWidth = 10;
  g.strokeRect(-146, -58, 292, 116);
  g.fillStyle = '#b9261d';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'bold 82px "Arial Black", Impact, sans-serif';
  g.fillText('FAKE!', 0, 4);
  g.restore();

  g.fillStyle = '#241726';
  g.textAlign = 'center';
  g.font = 'bold 34px "Courier New", monospace';
  g.fillText('SERIAL #0000', 192, 344);
  g.font = 'bold 30px "Arial Black", Arial, sans-serif';
  g.fillText('PRINTED 1981', 192, 404);
  g.fillStyle = '#b9261d';
  g.font = 'bold 26px "Arial Black", Arial, sans-serif';
  g.fillText('NO COURT STAMP', 192, 456);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeBootPlateTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#b9261d';
  g.beginPath();
  g.arc(128, 128, 122, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#f2c130';
  g.lineWidth = 12;
  g.stroke();
  g.strokeStyle = '#1e1622';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(128, 128, 120, 0, Math.PI * 2);
  g.stroke();

  g.fillStyle = '#ffe159';
  g.textAlign = 'center';
  g.font = 'bold 74px "Arial Black", Impact, sans-serif';
  g.fillText('$500', 128, 126);
  g.fillStyle = '#ffffff';
  g.font = 'bold 36px "Arial Black", Impact, sans-serif';
  g.fillText('BOOTED', 128, 180);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeVerdictBadgeTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 720;
  c.height = 176;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2e6b54';
  g.fillRect(10, 10, 326, 156);
  g.strokeStyle = '#1e1622';
  g.lineWidth = 10;
  g.strokeRect(10, 10, 326, 156);

  g.fillStyle = '#b83226';
  g.fillRect(384, 10, 326, 156);
  g.strokeRect(384, 10, 326, 156);

  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.font = 'bold 42px "Arial Black", Impact, sans-serif';
  g.fillText('SMART', 173, 74);
  g.fillText('MOVE?', 173, 130);
  g.fillText('DESERVED', 547, 74);
  g.fillText('$500?', 547, 130);

  g.fillStyle = '#f5dfb2';
  g.font = 'bold 28px "Arial Black", Arial, sans-serif';
  g.fillText('OR', 360, 100);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeGrilleTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = '#252429';
  g.fillRect(0, 0, 256, 96);
  g.fillStyle = '#3d3c42';
  for (let y = 10; y < 86; y += 14) {
    g.fillRect(8, y, 240, 7);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeSeatTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#5c3c28';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#472c1c';
  for (let x = 0; x < 128; x += 20) g.fillRect(x, 0, 4, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- Chunky Yellow/Red $500 Steel Wheel Boot ----------
const WheelBoot84: React.FC<{
  position: [number, number, number];
  yellowMat: THREE.MeshToonMaterial;
  redMat: THREE.MeshToonMaterial;
  steelMat: THREE.MeshToonMaterial;
  plateTex: THREE.CanvasTexture;
}> = ({position, yellowMat, redMat, steelMat, plateTex}) => (
  <group position={position}>
    {/* Heavy diagonal yellow clamp arm spanning tire diameter */}
    <mesh position={[0, -0.02, 0.08]} rotation={[0, 0, 0.22]} castShadow material={yellowMat}>
      <boxGeometry args={[0.14, 0.78, 0.11]} />
    </mesh>
    {/* Top & bottom clamping jaws gripping around tire tread */}
    <mesh position={[-0.08, 0.34, -0.08]} castShadow material={yellowMat}>
      <boxGeometry args={[0.28, 0.11, 0.36]} />
    </mesh>
    <mesh position={[0.08, -0.31, -0.06]} castShadow material={yellowMat}>
      <boxGeometry args={[0.32, 0.12, 0.36]} />
    </mesh>
    {/* Steel lug shield covering the hubcap */}
    <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]} castShadow material={redMat}>
      <cylinderGeometry args={[0.24, 0.26, 0.08, 22]} />
    </mesh>
    {/* Crisp "$500 BOOTED" circular stencil plate facing straight toward street camera */}
    <mesh position={[0, 0, 0.135]}>
      <circleGeometry args={[0.23, 24]} />
      <meshBasicMaterial map={plateTex} />
    </mesh>
    {/* Padlock cylinder */}
    <mesh position={[0.12, 0.18, 0.13]} castShadow material={steelMat}>
      <boxGeometry args={[0.09, 0.11, 0.06]} />
    </mesh>
    {/* Rear bar sticking toward curb for silhouette clarity */}
    <mesh position={[-0.24, -0.14, 0.04]} rotation={[0, 0, -0.38]} castShadow material={yellowMat}>
      <boxGeometry args={[0.42, 0.08, 0.08]} />
    </mesh>
  </group>
);

// ---------- Authentic Boxy 1984 European/Compact Sedan ----------
const BoxySedan84: React.FC<{
  position: [number, number, number];
  ry?: number;
  color: string;
  spin?: number;
  mats: {
    chrome: THREE.MeshToonMaterial;
    rubber: THREE.MeshToonMaterial;
    hubcap: THREE.MeshToonMaterial;
    darkMetal: THREE.MeshToonMaterial;
    lamp: THREE.MeshBasicMaterial;
    amber: THREE.MeshToonMaterial;
    tailRed: THREE.MeshToonMaterial;
    glass: THREE.MeshBasicMaterial;
    blob: THREE.MeshBasicMaterial;
    seat: THREE.MeshToonMaterial;
    grilleTex: THREE.CanvasTexture;
  };
  ticket?: React.ReactNode;
  boot?: React.ReactNode;
}> = ({position, ry = 0, color, spin = 0, mats, ticket, boot}) => {
  const bodyMat = useMemo(() => lookToon({color}, 0.55), [color]);
  const hoodTrimMat = useMemo(() => lookToon({color: '#2c2b30'}), []);

  return (
    <group position={position} rotation={[0, ry, 0]}>
      {/* Grounded contact shadow oval */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} scale={[2.16, 0.96, 1]} material={mats.blob}>
        <circleGeometry args={[1, 24]} />
      </mesh>

      {/* Main boxy lower chassis body (length 3.92m, height 0.62m, width 1.62m) */}
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow material={bodyMat}>
        <boxGeometry args={[3.92, 0.58, 1.62]} />
      </mesh>
      {/* Slight hood crown forward */}
      <mesh position={[1.28, 0.87, 0]} rotation={[0, 0, -0.05]} castShadow receiveShadow material={bodyMat}>
        <boxGeometry args={[1.34, 0.09, 1.56]} />
      </mesh>
      {/* Dark hood air louvers (signature detail from user's reference car!) */}
      {[-0.36, -0.26, -0.16, -0.06, 0.04, 0.14].map((lz, i) => (
        <mesh key={i} position={[0.78, 0.922, lz]} material={hoodTrimMat}>
          <boxGeometry args={[0.14, 0.012, 0.032]} />
        </mesh>
      ))}
      {/* Trunk deck rear */}
      <mesh position={[-1.42, 0.88, 0]} castShadow receiveShadow material={bodyMat}>
        <boxGeometry args={[1.04, 0.08, 1.56]} />
      </mesh>

      {/* Interior visible through boxy windows (ribbed brown vinyl seats + dash + steering wheel) */}
      <group>
        <mesh position={[-0.08, 0.98, -0.34]} rotation={[0, 0, -0.12]} material={mats.seat}>
          <boxGeometry args={[0.20, 0.52, 0.48]} />
        </mesh>
        <mesh position={[-0.08, 0.98, 0.34]} rotation={[0, 0, -0.12]} material={mats.seat}>
          <boxGeometry args={[0.20, 0.52, 0.48]} />
        </mesh>
        <mesh position={[-0.86, 0.96, 0]} rotation={[0, 0, -0.15]} material={mats.seat}>
          <boxGeometry args={[0.22, 0.48, 1.24]} />
        </mesh>
        <mesh position={[0.56, 0.88, 0]} material={mats.darkMetal}>
          <boxGeometry args={[0.28, 0.24, 1.38]} />
        </mesh>
        {/* Steering wheel */}
        <mesh position={[0.38, 1.01, -0.36]} rotation={[0, Math.PI / 2, 0.3]} material={mats.darkMetal}>
          <torusGeometry args={[0.14, 0.022, 8, 16]} />
        </mesh>
      </group>

      {/* Boxy greenhouse roof & thin A/B/C pillars */}
      <mesh position={[-0.36, 1.44, 0]} castShadow receiveShadow material={bodyMat}>
        <boxGeometry args={[1.76, 0.08, 1.40]} />
      </mesh>
      {/* A-pillars (raked front windshield frame) */}
      {[-0.69, 0.69].map((pz, i) => (
        <mesh key={'a' + i} position={[0.56, 1.15, pz]} rotation={[0, 0, 0.36]} castShadow material={bodyMat}>
          <boxGeometry args={[0.08, 0.64, 0.07]} />
        </mesh>
      ))}
      {/* B-pillars */}
      {[-0.70, 0.70].map((pz, i) => (
        <mesh key={'b' + i} position={[-0.22, 1.16, pz]} castShadow material={bodyMat}>
          <boxGeometry args={[0.09, 0.58, 0.06]} />
        </mesh>
      ))}
      {/* C-pillars */}
      {[-0.69, 0.69].map((pz, i) => (
        <mesh key={'c' + i} position={[-1.18, 1.15, pz]} rotation={[0, 0, -0.32]} castShadow material={bodyMat}>
          <boxGeometry args={[0.16, 0.62, 0.07]} />
        </mesh>
      ))}

      {/* Tinted dusty glass windshield, rear glass, and side windows (parent Z-rot keeps planes flush with A/C pillars) */}
      <group position={[0.58, 1.15, 0]} rotation={[0, 0, 0.36]}>
        <mesh rotation={[0, Math.PI / 2, 0]} material={mats.glass}>
          <planeGeometry args={[1.34, 0.62]} />
        </mesh>
        {/* Rubber windshield wipers resting cleanly across lower windshield */}
        <mesh position={[0.025, -0.18, -0.18]} rotation={[0.08, 0, 0]} material={mats.rubber}>
          <boxGeometry args={[0.025, 0.03, 0.52]} />
        </mesh>
        <mesh position={[0.025, -0.18, 0.34]} rotation={[0.06, 0, 0]} material={mats.rubber}>
          <boxGeometry args={[0.025, 0.03, 0.48]} />
        </mesh>
        {/* Optional Hero Ticket tucked directly under the front wiper! */}
        {ticket}
      </group>
      <group position={[-1.18, 1.15, 0]} rotation={[0, 0, -0.32]}>
        <mesh rotation={[0, -Math.PI / 2, 0]} material={mats.glass}>
          <planeGeometry args={[1.34, 0.62]} />
        </mesh>
      </group>
      {[-0.71, 0.71].map((wz, i) => (
        <mesh key={'sw' + i} position={[-0.31, 1.16, wz]} rotation={[0, wz > 0 ? 0 : Math.PI, 0]} material={mats.glass}>
          <planeGeometry args={[1.64, 0.50]} />
        </mesh>
      ))}

      {/* Front black slatted grille + rectangular headlights + amber turn signals */}
      <mesh position={[1.97, 0.62, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.88, 0.28]} />
        <meshBasicMaterial map={mats.grilleTex} />
      </mesh>
      {[-0.56, 0.56].map((hz, i) => (
        <group key={'hl' + i}>
          <mesh position={[1.97, 0.64, hz]} material={mats.darkMetal}>
            <boxGeometry args={[0.05, 0.19, 0.28]} />
          </mesh>
          <mesh position={[1.998, 0.64, hz]} rotation={[0, Math.PI / 2, 0]} material={mats.lamp}>
            <planeGeometry args={[0.23, 0.15]} />
          </mesh>
          <mesh position={[1.98, 0.48, hz]} material={mats.amber}>
            <boxGeometry args={[0.04, 0.065, 0.18]} />
          </mesh>
        </group>
      ))}

      {/* Rear tail lights */}
      {[-0.58, 0.58].map((tz, i) => (
        <mesh key={'tl' + i} position={[-1.97, 0.64, tz]} material={mats.tailRed}>
          <boxGeometry args={[0.05, 0.16, 0.28]} />
        </mesh>
      ))}

      {/* Chrome bumpers front & back with black rubber over-riders */}
      {[2.03, -2.03].map((bx, i) => (
        <group key={'bm' + i}>
          <mesh position={[bx, 0.37, 0]} castShadow material={mats.chrome}>
            <boxGeometry args={[0.14, 0.13, 1.68]} />
          </mesh>
          {[-0.46, 0.46].map((oz, j) => (
            <mesh key={j} position={[bx + (bx > 0 ? 0.06 : -0.06), 0.38, oz]} material={mats.rubber}>
              <boxGeometry args={[0.06, 0.16, 0.09]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Side mirrors & door handles */}
      {[-0.86, 0.86].map((mz, i) => (
        <mesh key={'mr' + i} position={[0.48, 0.90, mz]} material={mats.chrome}>
          <boxGeometry args={[0.07, 0.08, 0.14]} />
        </mesh>
      ))}
      {[-0.825, 0.825].map((dz, i) => (
        <mesh key={'dh' + i} position={[-0.08, 0.78, dz]} material={mats.chrome}>
          <boxGeometry args={[0.16, 0.035, 0.03]} />
        </mesh>
      ))}

      {/* Four grounded wheels with crisp steel hubcaps */}
      {[1.28, -1.26].map((wx) =>
        [-0.78, 0.78].map((wz) => (
          <group key={wx + '_' + wz} position={[wx, 0.33, wz]} rotation={[Math.PI / 2, spin, 0]}>
            <mesh castShadow receiveShadow material={mats.rubber}>
              <cylinderGeometry args={[0.33, 0.33, 0.21, 22]} />
            </mesh>
            <mesh material={mats.hubcap}>
              <cylinderGeometry args={[0.20, 0.20, 0.225, 18]} />
            </mesh>
            <mesh material={mats.darkMetal}>
              <cylinderGeometry args={[0.08, 0.08, 0.235, 12]} />
            </mesh>
          </group>
        ))
      )}

      {/* Optional chunky $500 steel wheel boot on front street-side wheel (+X, +Z) */}
      {boot}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30;

  const mats = useMemo(
    () => ({
      chrome: lookToon({color: '#cfd5dc'}, 1.2),
      rubber: lookToon({color: '#262328'}),
      hubcap: lookToon({color: '#9ea5ae'}, 0.9),
      darkMetal: lookToon({color: '#34363d'}),
      lamp: new THREE.MeshBasicMaterial({color: '#f7ecc9'}),
      amber: lookToon({color: '#d48224'}),
      tailRed: lookToon({color: '#a82b24'}),
      glass: new THREE.MeshBasicMaterial({color: '#6b7e8c', transparent: true, opacity: 0.38, side: THREE.DoubleSide}),
      blob: new THREE.MeshBasicMaterial({color: '#1b1620', transparent: true, opacity: 0.42, depthWrite: false}),
      seat: lookToon({map: makeSeatTex()}),
      grilleTex: makeGrilleTex(),
      yellowBoot: lookToon({color: '#e6b822'}, 0.4),
      redBoot: lookToon({color: '#b9261d'}, 0.3),
      steel: lookToon({color: '#767d85'}, 0.9),
      tealTrim: lookToon({color: '#2a4d4c'}),
      creamTrim: lookToon({color: '#e4d5b7'}),
      sandstone: lookToon({color: '#c7b08e'}),
      darkIron: lookToon({color: '#2a2930'}),
      shopGlass: new THREE.MeshBasicMaterial({color: '#2c3d46'}),
      winFrame: lookToon({color: '#264446'}),
      curtain: new THREE.MeshBasicMaterial({color: '#78919e'}),
    }),
    []
  );

  const tex = useMemo(
    () => ({
      cobble: makeCobbleTex(),
      flagstone: makeFlagstoneTex(),
      brickRed: makeBrickWallTex('#914d3d', '#763b2d', '#a65e4c', 8411),
      brickWarm: makeBrickWallTex('#a86c51', '#8e573f', '#ba7e62', 8412),
      signBakery: makeFasciaSignTex('BAKERY', '#4b3626', '#f2dfc0'),
      signApoth: makeFasciaSignTex('APOTHECARY', '#234240', '#f0ddba'),
      signPost: makeFasciaSignTex('POST', '#2a4648', '#f2e0bd'),
      awnStripe: makeAwningTex('#6b3b2c', '#dfceb2'),
      ticketFront: makeTicketFrontTex(),
      ticketBack: makeTicketBackTex(),
      bootPlate: makeBootPlateTex(),
      verdictBadge: makeVerdictBadgeTex(),
    }),
    []
  );

  // ---------- Story Prop Beats ----------
  // 1) Faded orange JUNE 1983 slip: slides cleanly onto the wiper during hook, stays there until awning pick-up, flips over revealing FAKE!, then rests right back under wiper beside the $500 boot!
  const placed = ease(3.45, 4.15, t);
  const inAwningHand = t >= 26.55 && t < 30.20;
  const flipProgress = ease(28.50, 29.40, t);
  const showBoot = t >= 30.20;
  const bootPop = showBoot ? Math.min(1, backOut((t - 30.20) / 0.25)) : 0;
  const showVerdict = t >= 39.21;
  const verdictPop = showVerdict ? backOut((t - 39.21) / 0.28) : 0;

  // Slip tucked flush beneath the sidewalk-side wiper inside the raked windshield group (+X outward normal, +Y up glass, -Z sidewalk side)
  const windshieldTicket = !inAwningHand ? (
    <group position={[0.014, -0.05 + (1 - placed) * 0.14, -0.24]}>
      <mesh rotation={[0, Math.PI / 2, -0.10]} castShadow>
        <planeGeometry args={[0.30, 0.40]} />
        <meshBasicMaterial map={tex.ticketFront} side={THREE.DoubleSide} />
      </mesh>
    </group>
  ) : null;

  // Chunky yellow & red $500 boot latched onto hero front sidewalk-facing wheel (+X, -Z side = [1.28, 0.33, -0.92], facing sidewalk camera!)
  const wheelBoot = showBoot ? (
    <group scale={bootPop} position={[1.28, 0.33, -0.92]} rotation={[0, Math.PI, 0]}>
      <WheelBoot84
        position={[0, 0, 0]}
        yellowMat={mats.yellowBoot}
        redMat={mats.redBoot}
        steelMat={mats.steel}
        plateTex={tex.bootPlate}
      />
    </group>
  ) : null;

  // Floating flipped slip held cleanly in front of rookie under APOTHECARY awning shadow (26.55 - 30.20s)
  const awningSlip = inAwningHand ? (
    <group
      position={[0.40, 1.16 + Math.sin((t - 26.55) * 2.2) * 0.02, 6.20]}
      rotation={[0, flipProgress * Math.PI, -0.05]}
    >
      <mesh>
        <planeGeometry args={[0.34, 0.45]} />
        <meshBasicMaterial map={tex.ticketFront} />
      </mesh>
      <mesh rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.34, 0.45]} />
        <meshBasicMaterial map={tex.ticketBack} />
      </mesh>
    </group>
  ) : null;

  return (
    <>
      {/* Kit Downtown World (sky, distant skyline, flanking buildings, clock, hydrants, calibrated shadows) */}
      <Town tod={tod} />
      <StreetClock hours={st.clock} />

      {/* ---------- Golden-Hour Cobblestone Street Overlay (zero z-fighting at y = 0.009) ---------- */}
      <mesh position={[0, 0.009, 13.22]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 9.85]} />
        <meshToonMaterial map={tex.cobble} />
      </mesh>
      {/* Near & Far Weathered Flagstone Sidewalks */}
      <mesh position={[0, 0.009, 6.22]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[92, 4.08]} />
        <meshToonMaterial map={tex.flagstone} />
      </mesh>
      <mesh position={[0, 0.009, 20.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[92, 3.9]} />
        <meshToonMaterial map={tex.flagstone} />
      </mesh>
      {/* Weathered stone curb cap along hero parking row */}
      <mesh position={[0, 0.112, 8.3]} receiveShadow material={mats.sandstone}>
        <boxGeometry args={[92, 0.02, 0.32]} />
      </mesh>

      {/* ---------- Hero Weathered Brick/Sandstone Storefront Row (-4.1..+4.1, z = 4.12) ---------- */}
      {/* Exact reference architecture: BAKERY (sandstone) | APOTHECARY (red brick + dark teal) | POST (red brick) */}
      <group position={[0, 0, 4.12]}>
        {/* Left bay: BAKERY (-4.10 .. -1.35) */}
        <group position={[-2.72, 0, 0]}>
          <mesh position={[0, 5.2, -2.5]} castShadow receiveShadow material={mats.sandstone}>
            <boxGeometry args={[2.76, 10.4, 5.0]} />
          </mesh>
          <mesh position={[0, 2.85, 0.08]}>
            <planeGeometry args={[2.32, 0.50]} />
            <meshBasicMaterial map={tex.signBakery} />
          </mesh>
          <mesh position={[0, 1.32, 0.04]} material={mats.shopGlass}>
            <planeGeometry args={[2.1, 2.1]} />
          </mesh>
          {[-1.18, 1.18].map((px, i) => (
            <mesh key={i} position={[px, 2.2, 0.08]} material={mats.creamTrim}>
              <boxGeometry args={[0.24, 4.4, 0.18]} />
            </mesh>
          ))}
          {[5.1, 8.1].map((wy, ri) =>
            [-0.65, 0.65].map((wx, ci) => (
              <group key={ri + '_' + ci} position={[wx, wy, 0.05]}>
                <mesh material={mats.winFrame}>
                  <boxGeometry args={[0.88, 1.54, 0.10]} />
                </mesh>
                <mesh position={[0, 0, 0.056]} material={mats.curtain}>
                  <planeGeometry args={[0.68, 1.32]} />
                </mesh>
              </group>
            ))
          )}
        </group>

        {/* Center bay: APOTHECARY (-1.35 .. +1.55) with striped awning creating the suspense shadow pool! */}
        <group position={[0.10, 0, 0]}>
          <mesh position={[0, 5.8, -2.5]} castShadow receiveShadow>
            <boxGeometry args={[2.92, 11.6, 5.0]} />
            <meshToonMaterial map={tex.brickRed} />
          </mesh>
          <mesh position={[0, 3.0, 0.08]}>
            <planeGeometry args={[2.68, 0.58]} />
            <meshBasicMaterial map={tex.signApoth} />
          </mesh>
          {/* Dark teal timber storefront surround */}
          <mesh position={[0, 1.38, 0.04]} material={mats.shopGlass}>
            <planeGeometry args={[2.35, 2.3]} />
          </mesh>
          {[-1.30, 1.30].map((px, i) => (
            <mesh key={i} position={[px, 2.2, 0.09]} material={mats.tealTrim}>
              <boxGeometry args={[0.26, 4.4, 0.20]} />
            </mesh>
          ))}
          {/* Striped canvas awning extending out over sidewalk */}
          <mesh position={[0, 2.52, 0.72]} rotation={[0.42, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.76, 0.05, 1.52]} />
            <meshToonMaterial map={tex.awnStripe} />
          </mesh>
          {/* Upper floor tall sash windows */}
          {[5.4, 8.6].map((wy, ri) =>
            [-0.72, 0.72].map((wx, ci) => (
              <group key={ri + '_' + ci} position={[wx, wy, 0.05]}>
                <mesh material={mats.winFrame}>
                  <boxGeometry args={[0.92, 1.62, 0.10]} />
                </mesh>
                <mesh position={[0, 0, 0.056]} material={mats.curtain}>
                  <planeGeometry args={[0.72, 1.40]} />
                </mesh>
                <mesh position={[0, -0.84, 0.09]} material={mats.sandstone}>
                  <boxGeometry args={[1.08, 0.12, 0.22]} />
                </mesh>
              </group>
            ))
          )}
          {/* Cornice */}
          <mesh position={[0, 11.45, 0.16]} material={mats.tealTrim}>
            <boxGeometry args={[3.04, 0.34, 0.44]} />
          </mesh>
        </group>

        {/* Right bay: POST (+1.55 .. +4.10) */}
        <group position={[2.82, 0, 0]}>
          <mesh position={[0, 5.4, -2.5]} castShadow receiveShadow>
            <boxGeometry args={[2.56, 10.8, 5.0]} />
            <meshToonMaterial map={tex.brickWarm} />
          </mesh>
          <mesh position={[0, 2.95, 0.08]}>
            <planeGeometry args={[2.18, 0.50]} />
            <meshBasicMaterial map={tex.signPost} />
          </mesh>
          <mesh position={[0, 1.32, 0.04]} material={mats.shopGlass}>
            <planeGeometry args={[1.95, 2.1]} />
          </mesh>
          {[-1.12, 1.12].map((px, i) => (
            <mesh key={i} position={[px, 2.2, 0.08]} material={mats.tealTrim}>
              <boxGeometry args={[0.24, 4.4, 0.18]} />
            </mesh>
          ))}
          {[5.2, 8.2].map((wy, ri) =>
            [-0.58, 0.58].map((wx, ci) => (
              <group key={ri + '_' + ci} position={[wx, wy, 0.05]}>
                <mesh material={mats.winFrame}>
                  <boxGeometry args={[0.84, 1.50, 0.10]} />
                </mesh>
                <mesh position={[0, 0, 0.056]} material={mats.curtain}>
                  <planeGeometry args={[0.64, 1.28]} />
                </mesh>
              </group>
            ))
          )}
        </group>

        {/* Vintage dark iron streetlamp standing near curb corner */}
        <group position={[-3.75, 0, 3.78]}>
          <mesh position={[0, 1.75, 0]} castShadow material={mats.darkIron}>
            <cylinderGeometry args={[0.06, 0.095, 3.5, 10]} />
          </mesh>
          <mesh position={[0, 3.65, 0]} castShadow material={mats.darkIron}>
            <cylinderGeometry args={[0.28, 0.14, 0.34, 6]} />
          </mesh>
          <mesh position={[0, 3.55, 0]} material={mats.lamp}>
            <sphereGeometry args={[0.14, 10, 10]} />
          </mesh>
        </group>
      </group>

      {/* ---------- Analog Curbside Parking Meters ---------- */}
      {[-7.2, -2.55, 2.38, 7.2, 11.8].map((mx, i) => (
        <Meter key={i} c={{p: [mx, 0, 8.02], flag: mx === 2.38 ? (t >= 20.5 ? 1 : 0) : i % 2}} />
      ))}

      {/* ---------- Hero Weathered Sage-Beige 1984 Boxy Sedan ---------- */}
      <BoxySedan84
        position={[0, 0, 9.45]}
        ry={0}
        color="#8c8a72"
        mats={mats}
        ticket={windshieldTicket}
        boot={wheelBoot}
      />

      {/* ---------- Matching Weathered 1984 Boxy Parked Row (both sides!) ---------- */}
      <BoxySedan84 position={[-4.8, 0, 9.45]} ry={0} color="#8d7c46" mats={mats} />
      <BoxySedan84 position={[-9.6, 0, 9.45]} ry={0} color="#c4ba9b" mats={mats} />
      <BoxySedan84 position={[-14.4, 0, 9.45]} ry={0} color="#5d8094" mats={mats} />
      <BoxySedan84 position={[6.8, 0, 9.45]} ry={0} color="#8c3e2e" mats={mats} />
      <BoxySedan84 position={[11.6, 0, 9.45]} ry={0} color="#5d8094" mats={mats} />

      {/* Far-side opposite curb row */}
      <BoxySedan84 position={[-8.2, 0, 16.95]} ry={Math.PI} color="#5d8094" mats={mats} />
      <BoxySedan84 position={[-3.2, 0, 16.95]} ry={Math.PI} color="#8c3e2e" mats={mats} />
      <BoxySedan84 position={[1.9, 0, 16.95]} ry={Math.PI} color="#8d7c46" mats={mats} />
      <BoxySedan84 position={[7.0, 0, 16.95]} ry={Math.PI} color="#8c8a72" mats={mats} />
      <BoxySedan84 position={[12.1, 0, 16.95]} ry={Math.PI} color="#c4ba9b" mats={mats} />

      {/* Moving far-lane boxy cars passed from stage.ts */}
      {st.cars.map((c, i) => (
        <BoxySedan84 key={'mc' + i} position={c.p} ry={c.ry ?? 0} color={c.col ?? '#8c3e2e'} spin={c.spin ?? 0} mats={mats} />
      ))}

      {/* Flipped orange slip held in the awning shadow pool (26.55 - 30.20s) */}
      {awningSlip}

      {/* Clean final SMART MOVE? | OR | DESERVED $500? badge angled directly toward boot-3 camera */}
      {showVerdict && verdictPop > 0.02 && (
        <mesh position={[0.60, 1.88, 7.22]} rotation={[0, 1.84, 0]} scale={[verdictPop * 1.50, verdictPop * 0.37, 1]} renderOrder={5}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.verdictBadge} side={THREE.DoubleSide} />
        </mesh>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
