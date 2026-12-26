// Dual-location 3D cinema set for 10_popcorn_trap (zero downtown street!):
//   Location A (x =  0): Velvet Cinema Concession Lobby (neon marquee, crimson walls, snack bar, giant popcorn tub, soda, ticket)
//   Location B (x = 32): Dark Blue Theater Auditorium (plush red seat wings, glowing silver screen, projector beam, animated $1 vs $12 profit bars)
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

// ---------- Canvas Texture Builders (cached once via useMemo) ----------
function makeLobbyCarpetTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#4f121b';
  g.fillRect(0, 0, 512, 512);
  // Classic Art-Deco diamond gold motif
  g.strokeStyle = '#c8922d';
  g.lineWidth = 6;
  for (let y = 0; y <= 512; y += 128) {
    for (let x = 0; x <= 512; x += 128) {
      g.beginPath();
      g.moveTo(x, y - 48);
      g.lineTo(x + 48, y);
      g.lineTo(x, y + 48);
      g.lineTo(x - 48, y);
      g.closePath();
      g.stroke();
      g.fillStyle = '#731a27';
      g.beginPath();
      g.arc(x, y, 16, 0, Math.PI * 2);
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
  g.fillStyle = '#5e1420';
  g.fillRect(0, 0, 512, 512);
  // Vertical velvet wainscoting stripes
  for (let x = 0; x < 512; x += 32) {
    g.fillStyle = x % 64 === 0 ? '#6b1825' : '#53111c';
    g.fillRect(x, 0, 32, 512);
  }
  // Gold art-deco trim rails
  g.fillStyle = '#d9a441';
  g.fillRect(0, 360, 512, 14);
  g.fillStyle = '#330b12';
  g.fillRect(0, 374, 512, 138);
  g.strokeStyle = '#c8922d';
  g.lineWidth = 4;
  g.strokeRect(18, 392, 220, 96);
  g.strokeRect(274, 392, 220, 96);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

function makeMarqueeTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 240;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1f0d12';
  g.fillRect(0, 0, 1024, 240);
  g.strokeStyle = '#f5be4a';
  g.lineWidth = 14;
  g.strokeRect(12, 12, 1000, 216);
  // Marquee chase bulbs around border
  for (let x = 32; x <= 992; x += 48) {
    for (const y of [24, 216]) {
      g.fillStyle = '#fff3b8';
      g.beginPath();
      g.arc(x, y, 7, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.fillStyle = '#ffdf78';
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
  // Classic red/cream vertical cinema stripes
  for (let x = 0; x < 1024; x += 64) {
    g.fillStyle = x % 128 === 0 ? '#8c1f2e' : '#5e131d';
    g.fillRect(x, 18, 64, 236);
  }
  g.fillStyle = '#e6b24c';
  g.fillRect(0, 0, 1024, 20);
  g.fillRect(0, 252, 1024, 28);
  g.fillStyle = '#1d1014';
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

function makePopcornStripeTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  for (let x = 0; x < 512; x += 64) {
    g.fillStyle = (x / 64) % 2 === 0 ? '#d92f2f' : '#fff8ea';
    g.fillRect(x, 0, 64, 256);
  }
  // Center medallion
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
  // Cool cinema screen gradient
  const grad = g.createLinearGradient(0, 0, 0, 460);
  grad.addColorStop(0, mode === 'hollywood' ? '#1e2c52' : '#0f1c38');
  grad.addColorStop(1, '#091024');
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 460);
  g.strokeStyle = mode === 'hollywood' ? '#f5be4a' : '#4ec9ff';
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
    g.fillStyle = '#6fe0ff';
    g.font = 'bold 52px "Arial Black", Impact, sans-serif';
    g.fillText('THE REAL POPCORN MATH', 512, 112);
    g.fillStyle = '#75b8ff';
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

function makeBeamTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, 'rgba(170,210,255,0.85)');
  v.addColorStop(0.65, 'rgba(130,180,255,0.28)');
  v.addColorStop(1, 'rgba(130,180,255,0)');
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
    {/* Red & white striped tub */}
    <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.25, 0.17, 0.56, 24]} />
      <meshToonMaterial map={stripeTex} emissive="#ffbe55" emissiveIntensity={glow * 0.2} />
    </mesh>
    {/* Overflowing buttery popcorn mound */}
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
        <meshToonMaterial color={i % 2 === 0 ? '#ffe16b' : '#fff2b2'} emissive="#ffd859" emissiveIntensity={glow * 0.28} />
      </mesh>
    ))}
  </group>
);

// ---------- Plush Red Theater Seat Bank ----------
const SeatRow: React.FC<{xStart: number; count: number; z: number}> = ({xStart, count, z}) => (
  <group>
    {Array.from({length: count}).map((_, i) => (
      <group key={i} position={[xStart + i * 0.88, 0, z]}>
        {/* Seat cushion */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.74, 0.18, 0.58]} />
          <meshToonMaterial color="#8f1e2c" />
        </mesh>
        {/* High velvet backrest */}
        <mesh position={[0, 0.72, -0.22]} castShadow>
          <boxGeometry args={[0.74, 0.68, 0.16]} />
          <meshToonMaterial color="#751824" />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.38, 0.54, 0]}>
          <boxGeometry args={[0.08, 0.34, 0.52]} />
          <meshToonMaterial color="#2a1d24" />
        </mesh>
        <mesh position={[0.38, 0.54, 0]}>
          <boxGeometry args={[0.08, 0.34, 0.52]} />
          <meshToonMaterial color="#2a1d24" />
        </mesh>
      </group>
    ))}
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
      counter: makeSnackCounterTex(),
      stripe: makePopcornStripeTex(),
      badge12: makeBadgeTex('POPCORN', '$12', '#d92f2f'),
      badgeTicket: makeBadgeTex('TICKET', '$12', '#e0a024', '#1a1208'),
      badgeCost: makeBadgeTex('REAL COST', '<$1', '#2a7cc7'),
      badgeSell: makeBadgeTex('YOU PAY', '$12', '#e6a825', '#1a1208'),
      scrHollywood: makeScreenTex('hollywood'),
      scrProfit: makeScreenTex('profit'),
      buySneak: makeBuySneakTex(),
      beam: makeBeamTex(),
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
      {/* LOCATION A: VELVET CINEMA CONCESSION LOBBY (x = 0)                */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Rich diamond-patterned carpet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial map={tex.carpet} roughness={0.92} />
        </mesh>
        {/* Back wall */}
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        {/* Left & right velvet side walls */}
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshToonMaterial map={tex.lobbyWall} />
        </mesh>
        {/* Ceiling */}
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#2a0a11" />
        </mesh>
        {/* Overhead Marquee Sign (high at y=3.35 so zero head occlusion!) */}
        <mesh position={[0, 3.45, -1.35]}>
          <planeGeometry args={[7.2, 1.65]} />
          <meshBasicMaterial map={tex.marquee} />
        </mesh>
        {/* Warm Art-Deco wall sconces */}
        {[-5.2, 5.2].map((sx) => (
          <group key={sx} position={[sx, 2.65, -1.3]}>
            <mesh>
              <cylinderGeometry args={[0.14, 0.22, 0.42, 12]} />
              <meshBasicMaterial color="#ffe49e" />
            </mesh>
          </group>
        ))}

        {/* Warm lobby practical light */}
        <pointLight position={[0, 3.6, 3.2]} intensity={14} distance={15} decay={1.2} color="#ffd99a" />
        <pointLight position={[1.2, 2.4, 2.8]} intensity={8} distance={9} decay={1.4} color="#ffcf78" />

        {/* Snack Bar Counter (matches COUNTER_SOLID: x=-1.9..1.9, y=0..0.62, z=1.65..2.55 — waist height!) */}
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

        {/* Giant Hero Popcorn Tub ($12) sitting on 0.62m counter */}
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

        {/* Golden $12 Movie Ticket Stand (shifted to x=0.38 so banker's face at x=1.05 is 100% unobstructed!) */}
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
      {/* LOCATION B: DARK BLUE THEATER AUDITORIUM (x = 32)                 */}
      {/* ================================================================= */}
      <group position={[32, 0, 0]}>
        {/* Deep navy carpet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 5.5]} receiveShadow>
          <planeGeometry args={[18, 17]} />
          <meshStandardMaterial color="#101830" roughness={0.95} />
        </mesh>
        {/* Back wall */}
        <mesh position={[0, 2.8, -1.45]} receiveShadow>
          <planeGeometry args={[18, 5.8]} />
          <meshStandardMaterial color="#0b1124" roughness={0.95} />
        </mesh>
        {/* Dark acoustic side walls */}
        <mesh position={[-8.8, 2.8, 5.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshStandardMaterial color="#0e162e" roughness={0.95} />
        </mesh>
        <mesh position={[8.8, 2.8, 5.5]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[17, 5.8]} />
          <meshStandardMaterial color="#0e162e" roughness={0.95} />
        </mesh>
        {/* Ceiling */}
        <mesh position={[0, 5.55, 5.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 17]} />
          <meshBasicMaterial color="#070a16" />
        </mesh>

        {/* Giant Silver Screen on back wall */}
        <mesh position={[0, 3.15, -1.32]}>
          <planeGeometry args={[9.2, 4.1]} />
          <meshBasicMaterial map={inHollywood ? tex.scrHollywood : tex.scrProfit} />
        </mesh>

        {/* Plush red theater seats framing left & right wings (center aisle wide open!) */}
        <SeatRow xStart={-5.8} count={4} z={0.7} />
        <SeatRow xStart={-5.8} count={4} z={2.0} />
        <SeatRow xStart={-5.8} count={4} z={3.3} />
        <SeatRow xStart={3.2} count={4} z={0.7} />
        <SeatRow xStart={3.2} count={4} z={2.0} />
        <SeatRow xStart={3.2} count={4} z={3.3} />

        {/* Cool projector spotlight & atmospheric beam */}
        <pointLight position={[0, 3.8, 2.8]} intensity={inAuditReveal ? 12 : 10} distance={16} decay={1.2} color="#8ab8ff" />
        <spotLight position={[0, 4.8, 5.5]} angle={0.5} penumbra={0.85} intensity={38 * Math.max(0.45, kMood)} distance={14} color="#b7d5ff" />
        <mesh position={[0, 3.8, 1.8]} rotation={[1.28, 0, 0]} renderOrder={5}>
          <coneGeometry args={[2.1, 6.2, 24, 1, true]} />
          <meshBasicMaterial
            map={tex.beam}
            color="#a9ceff"
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Center-stage Hero Popcorn Tub + Animated 3D Profit Bar Chart! */}
        <PopcornTub position={[0, 0.0, 1.15]} scale={1.32} stripeTex={tex.stripe} glow={inAuditReveal ? 1.2 : 0.6} />

        {/* <$1 COST tiny stub bar (left) */}
        <group position={[-0.95, 0, 1.6]}>
          <mesh position={[0, 0.19, 0]} castShadow>
            <boxGeometry args={[0.72, 0.38, 0.56]} />
            <meshToonMaterial color="#3083d1" emissive="#2a7cc7" emissiveIntensity={0.35} />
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
            <meshToonMaterial color="#f5b832" emissive="#ffbf38" emissiveIntensity={0.35 + profitRise * 0.45} />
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
