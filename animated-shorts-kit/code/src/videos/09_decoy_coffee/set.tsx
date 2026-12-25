// Bespoke 3D set for 09_decoy_coffee: downtown corner grocery repurposed as a sunlit espresso bar!
// Includes canvas-textured counter, dynamic overhead menu board ($2.00 | $4.50 | $5.00),
// 3 chunky toon-styled hero cups with animated steam, disappearing/slam-back Medium DECOY cup,
// red DECOY stamp badge, and warm spotlight cone during the blue-night MOOD drop.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, moodAt, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '09_decoy_coffee/voice.mp3',
  bed: '09_decoy_coffee/bed.mp3',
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
  const k = 2.0;
  return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
};

// ---------- canvas textures (deterministic, cached via useMemo) ----------
function makeMenuTex(mode: 'full' | 'decoy' | 'nodecoy'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 360;
  const g = c.getContext('2d')!;

  // Chalkboard base with warm wood border
  g.fillStyle = '#1b2428';
  g.fillRect(0, 0, c.width, c.height);

  // Subtle chalkboard grain
  g.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 65; i++) {
    g.fillRect((i * 97) % 1024, (i * 53) % 360, 140, 2);
  }

  g.strokeStyle = '#6f4222';
  g.lineWidth = 22;
  g.strokeRect(11, 11, c.width - 22, c.height - 22);
  g.strokeStyle = '#f2c15a';
  g.lineWidth = 4;
  g.strokeRect(26, 26, c.width - 52, c.height - 52);

  // Header
  g.fillStyle = '#f7ebd2';
  g.font = 'bold 46px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('COFFEE MENU', 512, 82);

  // Dividers
  g.strokeStyle = 'rgba(247,235,210,0.28)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(352, 108);
  g.lineTo(352, 318);
  g.moveTo(672, 108);
  g.lineTo(672, 318);
  g.stroke();

  // Column 1: SMALL $2.00
  g.fillStyle = '#4ad1be';
  g.font = 'bold 42px "Arial Black", Impact, sans-serif';
  g.fillText('SMALL', 190, 165);
  g.fillStyle = '#ffffff';
  g.font = 'bold 78px "Arial Black", Impact, sans-serif';
  g.fillText('$2.00', 190, 255);
  g.fillStyle = '#c8ece6';
  g.font = 'bold 26px Arial, sans-serif';
  g.fillText('8 OZ', 190, 298);

  // Column 2: MEDIUM $4.50 (changes across story!)
  if (mode === 'nodecoy') {
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.font = 'bold 42px "Arial Black", Impact, sans-serif';
    g.fillText('MEDIUM', 512, 165);
    g.fillStyle = 'rgba(255,255,255,0.14)';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('— —', 512, 255);
    g.fillStyle = 'rgba(255,110,90,0.55)';
    g.font = 'bold 28px "Arial Black", Arial, sans-serif';
    g.fillText('REMOVED', 512, 298);
  } else {
    if (mode === 'decoy') {
      g.fillStyle = 'rgba(232,68,52,0.22)';
      g.fillRect(360, 106, 304, 214);
      g.strokeStyle = '#ff543d';
      g.lineWidth = 6;
      g.strokeRect(364, 110, 296, 206);
    }
    g.fillStyle = mode === 'decoy' ? '#ff694e' : '#ff9f6e';
    g.font = 'bold 42px "Arial Black", Impact, sans-serif';
    g.fillText('MEDIUM', 512, 165);
    g.fillStyle = '#ffffff';
    g.font = 'bold 78px "Arial Black", Impact, sans-serif';
    g.fillText('$4.50', 512, 255);
    g.fillStyle = mode === 'decoy' ? '#ffdf6b' : '#f2d9c2';
    g.font = 'bold 28px "Arial Black", Arial, sans-serif';
    g.fillText(mode === 'decoy' ? '★ DECOY! ★' : '12 OZ', 512, 298);
  }

  // Column 3: LARGE $5.00
  g.fillStyle = '#f9c242';
  g.font = 'bold 42px "Arial Black", Impact, sans-serif';
  g.fillText('LARGE', 834, 165);
  g.fillStyle = '#ffffff';
  g.font = 'bold 78px "Arial Black", Impact, sans-serif';
  g.fillText('$5.00', 834, 255);
  g.fillStyle = '#ffe9a8';
  g.font = 'bold 26px Arial, sans-serif';
  g.fillText(mode === 'nodecoy' ? '20 OZ' : '20 OZ (+50¢!)', 834, 298);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCounterFrontTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 320;
  const g = c.getContext('2d')!;

  // Rich walnut espresso bar paneling
  g.fillStyle = '#4e2f1d';
  g.fillRect(0, 0, 1024, 320);

  // Vertical slat grooves
  for (let x = 0; x < 1024; x += 48) {
    g.fillStyle = x % 96 === 0 ? '#5b3722' : '#462a19';
    g.fillRect(x, 18, 42, 284);
    g.fillStyle = '#2d1a10';
    g.fillRect(x + 42, 18, 6, 284);
  }

  // Brass top trim + kickplate
  g.fillStyle = '#d9a441';
  g.fillRect(0, 0, 1024, 18);
  g.fillStyle = '#2b1b12';
  g.fillRect(0, 292, 1024, 28);

  // Center enamel plaque: "ESPRESSO BAR"
  g.fillStyle = '#1d2d30';
  g.fillRect(302, 92, 420, 128);
  g.strokeStyle = '#f2c15a';
  g.lineWidth = 8;
  g.strokeRect(302, 92, 420, 128);
  g.fillStyle = '#f7ebd2';
  g.font = 'bold 46px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('ESPRESSO BAR', 512, 174);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePriceBadgeTex(label: string, price: string, bg: string, fg = '#fff'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 128);
  g.strokeStyle = '#1a1618';
  g.lineWidth = 10;
  g.strokeRect(5, 5, 246, 118);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.font = 'bold 30px "Arial Black", Arial, sans-serif';
  g.fillText(label, 128, 46);
  g.font = 'bold 54px "Arial Black", Impact, sans-serif';
  g.fillText(price, 128, 102);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDecoyStampTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 512, 160);
  g.fillStyle = '#d93025';
  g.fillRect(14, 18, 484, 124);
  g.strokeStyle = '#fff5d6';
  g.lineWidth = 12;
  g.strokeRect(24, 28, 464, 104);
  g.fillStyle = '#ffffff';
  g.font = 'bold 84px "Arial Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('DECOY!', 256, 110);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, 'rgba(255,232,168,0.85)');
  v.addColorStop(0.65, 'rgba(255,220,130,0.32)');
  v.addColorStop(1, 'rgba(255,220,130,0)');
  g.fillStyle = v;
  g.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- reusable chunky toon cup ----------
const HeroCup: React.FC<{
  x: number;
  yOffset?: number;
  scale?: number;
  height: number;
  rTop: number;
  rBot: number;
  sleeve: string;
  badgeTex: THREE.CanvasTexture;
  t: number;
  phase: number;
  highlight?: number;
  showSteam?: boolean;
}> = ({x, yOffset = 0, scale = 1, height, rTop, rBot, sleeve, badgeTex, t, phase, highlight = 0, showSteam = true}) => {
  const yBase = 1.0 + yOffset;
  return (
    <group position={[x, yBase, 6.72]} scale={scale}>
      {/* White paper cup body */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[rTop, rBot, height, 24]} />
        <meshToonMaterial color="#f8f2e6" emissive="#ffd98a" emissiveIntensity={highlight * 0.28} />
      </mesh>
      {/* Colored sleeve band */}
      <mesh position={[0, height * 0.44, 0]} castShadow>
        <cylinderGeometry args={[rTop * 0.94, rBot * 1.08, height * 0.42, 24]} />
        <meshToonMaterial color={sleeve} emissive={sleeve} emissiveIntensity={highlight * 0.4} />
      </mesh>
      {/* Chunky lid rim + sip dome */}
      <mesh position={[0, height + 0.028, 0]} castShadow>
        <cylinderGeometry args={[rTop * 1.08, rTop * 1.05, 0.056, 24]} />
        <meshToonMaterial color="#2a2426" />
      </mesh>
      <mesh position={[0, height + 0.068, 0]}>
        <cylinderGeometry args={[rTop * 0.9, rTop * 0.98, 0.03, 24]} />
        <meshToonMaterial color="#383034" />
      </mesh>
      {/* Price badge facing +Z straight toward camera */}
      <mesh position={[0, height * 0.44, rTop * 1.02 + 0.02]}>
        <planeGeometry args={[0.42, 0.21]} />
        <meshBasicMaterial map={badgeTex} />
      </mesh>
      {/* Rising animated steam puffs */}
      {showSteam &&
        [0, 1, 2].map((i) => {
          const ph = ((t * 0.72 + phase + i * 0.33) % 1);
          const sy = height + 0.14 + ph * 0.55;
          const sx = Math.sin(t * 2.4 + i * 2.1 + phase) * 0.055;
          const sc = 0.06 + Math.sin(ph * Math.PI) * 0.075;
          return (
            <mesh key={i} position={[sx, sy, 0]} scale={sc}>
              <sphereGeometry args={[1, 10, 10]} />
              <meshBasicMaterial color="#fffaf0" transparent opacity={0.42 * (1 - ph)} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const t = f / 30;
  const kMood = moodAt(f);

  const tex = useMemo(
    () => ({
      menuFull: makeMenuTex('full'),
      menuDecoy: makeMenuTex('decoy'),
      menuNoDecoy: makeMenuTex('nodecoy'),
      counterFront: makeCounterFrontTex(),
      badgeS: makePriceBadgeTex('SMALL', '$2.00', '#2b9e90'),
      badgeM: makePriceBadgeTex('MEDIUM', '$4.50', '#d9483b'),
      badgeL: makePriceBadgeTex('LARGE', '$5.00', '#e09f24', '#1f1610'),
      decoyStamp: makeDecoyStampTex(),
      beam: makeGlowTex(),
    }),
    []
  );

  // Story choreography for the Medium $4.50 DECOY cup!
  const inDecoyReveal = t >= 19.3 && t < 21.53;
  const inCompare = t >= 21.53 && t < 26.22;
  const menuTex = inCompare ? tex.menuNoDecoy : inDecoyReveal || (t >= 26.22 && t < 28.0) ? tex.menuDecoy : tex.menuFull;

  // Lift Medium cup cleanly up & shrink away during "Without it..." (21.53..26.22s),
  // then slam back onto the counter with overshoot bounce at 26.22s!
  let medY = 0;
  let medScale = 1;
  if (inCompare) {
    const outK = ease(21.53, 22.15, t);
    medY = outK * 1.45;
    medScale = Math.max(0.01, 1 - outK * 0.99);
  } else if (t >= 26.22 && t < 26.85) {
    const inK = backOut((t - 26.22) / 0.42);
    medY = (1 - inK) * 1.35;
    medScale = Math.max(0.05, inK);
  }

  // Emphasize the named cup during the opening price list + hook
  const smallHL = (t >= 3.88 && t < 5.35) || (t >= 23.0 && t < 24.0) || (t >= 25.2 && t < 26.22) ? 1 : 0;
  const medHL = (t >= 1.3 && t < 2.55) || (t >= 5.45 && t < 6.95) || (t >= 17.2 && t < 21.53) || (t >= 26.22 && t < 27.9) ? 1 : 0;
  const largeHL = (t >= 7.03 && t < 11.7) || (t >= 12.6 && t < 14.3) || (t >= 24.1 && t < 25.18) || (t >= 27.98 && t < 30.5) ? 1 : 0;

  // Pop "DECOY!" stamp badge above the Medium cup on "It is a decoy" & slam-back
  const showStamp = (t >= 20.42 && t < 21.53) || (t >= 26.52 && t < 27.75);
  const stampPop =
    t >= 20.42 && t < 21.53 ? backOut((t - 20.42) / 0.24) : t >= 26.52 && t < 27.75 ? backOut((t - 26.52) / 0.22) : 0;

  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {/* ---- Espresso bar counter (aligned with COUNTER_SOLID: x=-1.75..1.75, y=0..1.0, z=6.32..7.18) ---- */}
      <group position={[0, 0, 6.75]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.92, 0.84]} />
          <meshToonMaterial color="#4e2f1d" />
        </mesh>
        {/* Front paneling plaque */}
        <mesh position={[0, 0.46, 0.425]}>
          <planeGeometry args={[3.48, 0.9]} />
          <meshBasicMaterial map={tex.counterFront} />
        </mesh>
        {/* Cream marble countertop slab */}
        <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.62, 0.08, 0.94]} />
          <meshToonMaterial color="#efe6d4" />
        </mesh>
      </group>

      {/* ---- Overhead Coffee Menu Board (aligned with MENU_SOLID: y=1.95..3.15, z=5.65) ---- */}
      <group position={[0, 2.55, 5.65]}>
        {/* Mounting posts connecting behind counter (clear of barista head at x=-1.25!) */}
        <mesh position={[-1.78, -1.25, -0.02]}>
          <boxGeometry args={[0.08, 2.5, 0.08]} />
          <meshToonMaterial color="#3b2618" />
        </mesh>
        <mesh position={[1.78, -1.25, -0.02]}>
          <boxGeometry args={[0.08, 2.5, 0.08]} />
          <meshToonMaterial color="#3b2618" />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[3.86, 1.32, 0.14]} />
          <meshToonMaterial color="#2b1e16" />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[3.72, 1.2]} />
          <meshBasicMaterial map={menuTex} />
        </mesh>
      </group>

      {/* ---- Three Hero 3D Coffee Cups ---- */}
      <HeroCup
        x={-0.95}
        height={0.36}
        rTop={0.145}
        rBot={0.105}
        sleeve="#2b9e90"
        badgeTex={tex.badgeS}
        t={t}
        phase={0.1}
        highlight={smallHL}
        scale={smallHL ? 1.08 : 1}
      />
      {medScale > 0.04 && (
        <HeroCup
          x={0}
          yOffset={medY}
          height={0.48}
          rTop={0.17}
          rBot={0.125}
          sleeve="#d9483b"
          badgeTex={tex.badgeM}
          t={t}
          phase={0.45}
          highlight={medHL}
          scale={medScale * (medHL ? 1.1 : 1)}
          showSteam={!inCompare}
        />
      )}
      <HeroCup
        x={0.95}
        height={0.64}
        rTop={0.205}
        rBot={0.145}
        sleeve="#e09f24"
        badgeTex={tex.badgeL}
        t={t}
        phase={0.8}
        highlight={largeHL}
        scale={largeHL ? 1.1 : 1}
      />

      {/* ---- Dramatic overhead spotlight pool during blue-night MOOD drop ---- */}
      {kMood > 0.08 && (
        <group position={[0, 1.0, 6.72]}>
          <spotLight
            position={[0, 2.75, 0.55]}
            angle={0.42}
            penumbra={0.85}
            intensity={46 * kMood}
            distance={7}
            decay={1.4}
            color="#ffe4a3"
          />
          <mesh position={[0, 1.25, 0]} renderOrder={5}>
            <coneGeometry args={[0.92, 2.5, 24, 1, true]} />
            <meshBasicMaterial
              map={tex.beam}
              color="#ffe6a8"
              transparent
              opacity={0.26 * kMood}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      )}

      {/* ---- Floating red DECOY! stamp badge ---- */}
      {showStamp && stampPop > 0.02 && (
        <mesh position={[0, 1.88, 6.95]} rotation={[0, 0, -0.09]} scale={[stampPop * 1.15, stampPop * 0.36, 1]} renderOrder={6}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex.decoyStamp} transparent depthWrite={false} />
        </mesh>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
