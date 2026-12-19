// Set composition & custom 1928 sliced-bread toon props for 03_sliced_bread (zero engine edits).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt, cl, ease, pop, type V3} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '03_sliced_bread_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 18);
const coneG = new THREE.ConeGeometry(1, 1, 12);
const sphG = new THREE.SphereGeometry(1, 14, 10);
const planeG = new THREE.PlaneGeometry(1, 1);
const binG = new THREE.CylinderGeometry(0.24, 0.19, 0.66, 20, 1, true);
const binBotG = new THREE.CircleGeometry(0.19, 20);
const torG = new THREE.TorusGeometry(0.06, 0.012, 8, 18, Math.PI);

const makeBoardTex = (top: string, mid: string, sub: string, bg: string, fg: string, accent: string) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = accent;
  g.lineWidth = 18;
  g.strokeRect(20, 20, c.width - 40, c.height - 40);
  g.strokeStyle = fg;
  g.lineWidth = 4;
  g.strokeRect(36, 36, c.width - 72, c.height - 72);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = accent;
  g.font = 'bold 74px Georgia, serif';
  g.fillText(top, c.width / 2, 195);
  g.fillStyle = fg;
  g.font = 'bold 68px Georgia, serif';
  g.fillText(mid, c.width / 2, 325);
  g.fillStyle = fg;
  g.fillRect(96, 405, c.width - 192, 6);
  g.fillStyle = accent;
  g.font = 'bold 52px Georgia, serif';
  g.fillText(sub, c.width / 2, 490);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const makeBlueprintTex = (charred: boolean) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = charred ? '#2d241f' : '#244e82';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = charred ? 'rgba(130,96,68,0.45)' : 'rgba(220,240,255,0.4)';
  g.lineWidth = 2;
  for (let x = 0; x <= c.width; x += 32) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, c.height);
    g.stroke();
  }
  for (let y = 0; y <= c.height; y += 32) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(c.width, y);
    g.stroke();
  }
  g.strokeStyle = charred ? '#a87d56' : '#e8f5ff';
  g.lineWidth = 5;
  g.strokeRect(110, 120, 210, 140);
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(145 + i * 24, 92);
    g.lineTo(145 + i * 24, 286);
    g.stroke();
  }
  if (charred) {
    const gr = g.createRadialGradient(256, 192, 50, 256, 192, 260);
    gr.addColorStop(0, 'rgba(30,18,12,0.15)');
    gr.addColorStop(1, 'rgba(18,10,6,0.92)');
    g.fillStyle = gr;
    g.fillRect(0, 0, c.width, c.height);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const useBreadMats = () =>
  useMemo(() => {
    const soldOutTex = makeBoardTex('SOLD OUT!', 'SLICED', 'BEFORE LUNCH', '#7b2a34', '#fbf3e0', '#f6c85f');
    const karmaTex = makeBoardTex('BEST THING', 'SINCE', 'SLICED BREAD!', '#27493f', '#fbf3e0', '#f6c85f');
    const bpClean = makeBlueprintTex(false);
    const bpChar = makeBlueprintTex(true);
    return {
      tableTop: lookToon({color: '#b87f47'}),
      tableTrim: lookToon({color: '#6d3e20'}),
      tableCloth: lookToon({color: '#fbf0d8'}),
      crust: lookToon({color: '#b9732e'}),
      crustDark: lookToon({color: '#8f4f1c'}),
      crumb: lookToon({color: '#f5e1b5'}),
      waxWrap: new THREE.MeshToonMaterial({
        color: '#fff6de',
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      }),
      waxBand: lookToon({color: '#c8432a'}),
      iron: lookToon({color: '#2c2b34'}),
      enamel: lookToon({color: '#3f766f'}),
      cream: lookToon({color: '#f3ebd4'}),
      brass: lookToon({color: '#d8a040', emissive: '#38250a'}, 1.15),
      steel: lookToon({color: '#d6dde6'}),
      pinMetal: lookToon({color: '#e5ecf2', emissive: '#222b33'}, 1.1),
      binBody: lookToon({color: '#7a838c', side: THREE.DoubleSide}),
      binRim: lookToon({color: '#4e555e'}),
      trashPaper: lookToon({color: '#e9dcc2'}),
      flameOuter: new THREE.MeshBasicMaterial({color: '#ff5d1a'}),
      flameMid: new THREE.MeshBasicMaterial({color: '#ffaa22'}),
      flameCore: new THREE.MeshBasicMaterial({color: '#fff08a'}),
      smoke: new THREE.MeshBasicMaterial({color: '#3d3942', transparent: true, opacity: 0.68}),
      soldOut: soldOutTex ? lookToon({map: soldOutTex}) : lookToon({color: '#7b2a34'}),
      karmaBoard: karmaTex ? lookToon({map: karmaTex}) : lookToon({color: '#27493f'}),
      bpClean: bpClean ? lookToon({map: bpClean}) : lookToon({color: '#244e82'}),
      bpChar: bpChar ? lookToon({map: bpChar}) : lookToon({color: '#2d241f'}),
      bulbGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.8, 0.9)}),
    };
  }, []);

type BM = ReturnType<typeof useBreadMats>;

const Loaf: React.FC<{
  bm: BM;
  p: V3;
  ry?: number;
  sc?: number;
  mode: 'whole' | 'crooked' | 'sliced' | 'pins' | 'wrapped';
  wrapK?: number;
  spread?: number;
  f: number;
}> = ({bm, p, ry = 0, sc = 1, mode, wrapK = 1, spread = 0, f}) => {
  const nSlices = 7;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      {mode === 'whole' && (
        <group>
          <mesh geometry={boxG} material={bm.crust} position={[0, 0.065, 0]} scale={[0.42, 0.13, 0.2]} castShadow />
          <mesh geometry={cylG} material={bm.crustDark} position={[0, 0.125, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.095, 0.42, 0.095]} castShadow />
        </group>
      )}
      {mode === 'crooked' && (
        <group>
          {/* Main remaining unsliced loaf chunk */}
          <mesh geometry={boxG} material={bm.crust} position={[-0.08, 0.062, 0]} scale={[0.26, 0.124, 0.2]} castShadow />
          <mesh geometry={cylG} material={bm.crustDark} position={[-0.08, 0.12, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.095, 0.26, 0.095]} castShadow />
          {/* Two crooked, squished sawed-off chunks */}
          <mesh geometry={boxG} material={bm.crumb} position={[0.1, 0.048, 0.025]} rotation={[0.12, 0.22, -0.35]} scale={[0.075, 0.095, 0.19]} castShadow />
          <mesh geometry={boxG} material={bm.crust} position={[0.19, 0.04, -0.02]} rotation={[-0.18, -0.15, -0.58]} scale={[0.06, 0.08, 0.18]} castShadow />
          {/* Dull bread knife sawing back and forth */}
          <group position={[0.055, 0.145 + Math.sin(f * 0.28) * 0.015, Math.sin(f * 0.28) * 0.075]} rotation={[0, 0, 0.06]}>
            <mesh geometry={boxG} material={bm.steel} position={[0, 0, 0]} scale={[0.01, 0.036, 0.34]} castShadow />
            <mesh geometry={boxG} material={bm.tableTrim} position={[0, 0.008, 0.23]} scale={[0.028, 0.036, 0.13]} castShadow />
          </group>
        </group>
      )}
      {(mode === 'sliced' || mode === 'pins' || mode === 'wrapped') && (
        <group>
          {Array.from({length: nSlices}, (_, i) => {
            const u = i - (nSlices - 1) / 2;
            const gap = mode === 'sliced' ? 0.016 + spread * 0.014 : mode === 'pins' ? 0.008 : 0.004;
            const x = u * (0.048 + gap);
            const tilt = mode === 'sliced' ? Math.sin(f * 0.08 + i * 0.5) * 0.025 : 0;
            return (
              <group key={i} position={[x, 0, 0]} rotation={[0, 0, tilt]}>
                <mesh geometry={boxG} material={bm.crumb} position={[0, 0.062, 0]} scale={[0.042, 0.124, 0.19]} castShadow />
                <mesh geometry={cylG} material={bm.crust} position={[0, 0.122, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.09, 0.045, 0.09]} castShadow />
                {(i === 0 || i === nSlices - 1) && (
                  <mesh geometry={boxG} material={bm.crustDark} position={[i === 0 ? -0.02 : 0.02, 0.062, 0]} scale={[0.008, 0.128, 0.195]} />
                )}
              </group>
            );
          })}
          {mode === 'pins' && (
            <>
              {[-0.045, 0.045].map((z, j) => (
                <group key={j} position={[0, 0.195, z]}>
                  <mesh geometry={torG} material={bm.pinMetal} scale={[2.2, 1.35, 1.2]} />
                  <mesh geometry={cylG} material={bm.pinMetal} position={[-0.132, -0.05, 0]} scale={[0.009, 0.12, 0.009]} />
                  <mesh geometry={cylG} material={bm.pinMetal} position={[0.132, -0.05, 0]} scale={[0.009, 0.12, 0.009]} />
                </group>
              ))}
              {/* Highlighted vertical hairpin sticking out as customers pull it */}
              <group position={[0.08, 0.23 + Math.max(0, Math.sin(f * 0.15)) * 0.035, 0.05]} rotation={[0, 0.3, -0.18]}>
                <mesh geometry={cylG} material={bm.pinMetal} position={[0, 0, 0]} scale={[0.008, 0.16, 0.008]} />
                <mesh geometry={sphG} material={bm.brass} position={[0, 0.08, 0]} scale={0.018} />
              </group>
            </>
          )}
          {mode === 'wrapped' && wrapK > 0.01 && (
            <group position={[(1 - ease(cl(wrapK))) * 0.32, 0, 0]}>
              <mesh geometry={boxG} material={bm.waxWrap} position={[0, 0.1, 0]} scale={[0.42, 0.22, 0.235]} />
              <mesh geometry={boxG} material={bm.waxBand} position={[0, 0.105, 0]} scale={[0.11, 0.226, 0.242]} />
            </group>
          )}
        </group>
      )}
    </group>
  );
};

const BreadSlicer: React.FC<{bm: BM; p: V3; ry?: number; sc?: number; f: number; showWaxRoll?: boolean; active?: boolean}> = ({
  bm,
  p,
  ry = 0,
  sc = 1,
  f,
  showWaxRoll = false,
  active = true,
}) => {
  const bladeOff = active ? Math.sin(f * 0.55) * 0.045 : 0;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={sc}>
      {/* Heavy cast-iron plinth */}
      <mesh geometry={boxG} material={bm.iron} position={[0, 0.035, 0]} scale={[0.74, 0.07, 0.48]} castShadow />
      {/* Enamel side arches */}
      <mesh geometry={boxG} material={bm.enamel} position={[-0.28, 0.24, 0]} scale={[0.1, 0.36, 0.42]} castShadow />
      <mesh geometry={boxG} material={bm.enamel} position={[0.28, 0.24, 0]} scale={[0.1, 0.36, 0.42]} castShadow />
      <mesh geometry={boxG} material={bm.brass} position={[0, 0.43, 0]} scale={[0.68, 0.055, 0.44]} castShadow />
      {/* Feed tray */}
      <mesh geometry={boxG} material={bm.cream} position={[0, 0.095, 0.02]} scale={[0.46, 0.025, 0.42]} />
      {/* Reciprocating steel blade rack */}
      <group position={[0, 0.24 + bladeOff, 0]}>
        {[-0.14, -0.09, -0.04, 0.01, 0.06, 0.11, 0.16].map((x, i) => (
          <mesh key={i} geometry={boxG} material={bm.steel} position={[x, 0, i % 2 === 0 ? 0.01 : -0.01]} scale={[0.008, 0.26, 0.04]} castShadow />
        ))}
      </group>
      {/* Brass side crank wheel */}
      <group position={[0.37, 0.24, 0]} rotation={[f * (active ? 0.24 : 0), 0, 0]}>
        <mesh geometry={cylG} material={bm.brass} rotation={[0, 0, Math.PI / 2]} scale={[0.12, 0.03, 0.12]} castShadow />
        <mesh geometry={cylG} material={bm.iron} position={[0.04, 0.075, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.018, 0.06, 0.018]} />
      </group>
      {/* Waxed-paper roll bar (revealed in turn/boom/karma) */}
      {showWaxRoll && (
        <group position={[0, 0.56, -0.1]}>
          <mesh geometry={cylG} material={bm.iron} position={[-0.28, -0.06, 0]} scale={[0.018, 0.16, 0.018]} />
          <mesh geometry={cylG} material={bm.iron} position={[0.28, -0.06, 0]} scale={[0.018, 0.16, 0.018]} />
          <mesh geometry={cylG} material={bm.waxWrap} rotation={[0, 0, Math.PI / 2]} scale={[0.075, 0.5, 0.075]} castShadow />
          <mesh geometry={boxG} material={bm.waxWrap} position={[0, -0.15, 0.08]} rotation={[-0.45, 0, 0]} scale={[0.46, 0.28, 0.008]} />
        </group>
      )}
    </group>
  );
};

const DisplayTable: React.FC<{bm: BM; p: V3; w: number; d: number; cloth?: boolean}> = ({bm, p, w, d, cloth = true}) => (
  <group position={p}>
    {/* Grounded wooden legs */}
    {[
      [-w / 2 + 0.07, -d / 2 + 0.07],
      [w / 2 - 0.07, -d / 2 + 0.07],
      [-w / 2 + 0.07, d / 2 - 0.07],
      [w / 2 - 0.07, d / 2 - 0.07],
    ].map(([lx, lz], i) => (
      <mesh key={i} geometry={boxG} material={bm.tableTrim} position={[lx, 0.37, lz]} scale={[0.07, 0.74, 0.07]} castShadow />
    ))}
    {/* Tabletop surface top = y 0.80 */}
    <mesh geometry={boxG} material={bm.tableTop} position={[0, 0.77, 0]} scale={[w, 0.06, d]} castShadow receiveShadow />
    {cloth && (
      <mesh geometry={boxG} material={bm.tableCloth} position={[0, 0.806, 0]} scale={[w * 0.92, 0.012, d * 0.9]} receiveShadow />
    )}
    <mesh geometry={boxG} material={bm.tableTrim} position={[0, 0.24, 0]} scale={[w - 0.14, 0.035, d - 0.14]} />
  </group>
);

const AFrameBoard: React.FC<{bm: BM; p: V3; ry: number; mat: THREE.Material}> = ({bm, p, ry, mat}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh
      geometry={boxG}
      material={[bm.tableTrim, bm.tableTrim, bm.tableTrim, bm.tableTrim, mat, bm.tableTrim]}
      position={[0, 0.49, 0.02]}
      rotation={[-0.14, 0, 0]}
      scale={[0.68, 0.94, 0.05]}
      castShadow
    />
    <mesh geometry={boxG} material={bm.tableTrim} position={[0, 0.46, -0.22]} rotation={[0.2, 0, 0]} scale={[0.64, 0.9, 0.035]} castShadow />
  </group>
);

const TrashBin: React.FC<{bm: BM; p: V3; tossedK: number; f: number}> = ({bm, p, tossedK, f}) => (
  <group position={p}>
    <mesh geometry={binG} material={bm.binBody} position={[0, 0.33, 0]} castShadow receiveShadow />
    <mesh geometry={binBotG} material={bm.binRim} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} />
    <mesh geometry={cylG} material={bm.binRim} position={[0, 0.65, 0]} scale={[0.255, 0.04, 0.255]} />
    <mesh geometry={sphG} material={bm.trashPaper} position={[-0.06, 0.56, 0.04]} scale={[0.1, 0.08, 0.09]} />
    <mesh geometry={sphG} material={bm.trashPaper} position={[0.08, 0.54, -0.05]} scale={[0.09, 0.07, 0.1]} />
    {tossedK > 0.01 && (
      <Loaf
        bm={bm}
        p={[-0.18 * (1 - ease(cl(tossedK))), 0.62 + Math.sin(cl(tossedK) * Math.PI) * 0.45, 0]}
        ry={0.6 + ease(cl(tossedK)) * 1.1}
        sc={0.72}
        mode="pins"
        f={f}
      />
    )}
  </group>
);

const WorkshopFire: React.FC<{bm: BM; p: V3; f: number}> = ({bm, p, f}) => (
  <group position={p}>
    {[
      [-0.24, 0, -0.02, 0.21, 0.72, 0.0],
      [0.02, 0, -0.06, 0.26, 0.96, 1.3],
      [0.26, 0, -0.02, 0.19, 0.64, 2.7],
      [-0.08, 0, 0.04, 0.18, 0.56, 4.1],
    ].map(([fx, fy, fz, r, h, ph], i) => {
      const k = 1 + Math.sin(f * 0.42 + ph) * 0.18;
      return (
        <group key={i} position={[fx, fy, fz]}>
          {/* Offset inner flame layers cleanly in +Z so toon InkPass draws crisp layered silhouettes with zero Z-clipping */}
          <mesh geometry={coneG} material={bm.flameOuter} position={[0, (h * k) / 2, 0]} scale={[r, h * k, r * 0.7]} />
          <mesh geometry={coneG} material={bm.flameMid} position={[0, (h * 0.68 * k) / 2, r * 0.36]} scale={[r * 0.62, h * 0.68 * k, r * 0.38]} />
          <mesh geometry={coneG} material={bm.flameCore} position={[0, (h * 0.38 * k) / 2, r * 0.56]} scale={[r * 0.36, h * 0.38 * k, r * 0.22]} />
        </group>
      );
    })}
    {Array.from({length: 5}, (_, i) => {
      const t = (f * 0.022 + i * 0.19) % 1;
      return (
        <mesh
          key={i}
          geometry={sphG}
          material={bm.smoke}
          position={[Math.sin(t * 6 + i) * 0.2, 0.9 + t * 1.05, Math.cos(t * 4 + i) * 0.1]}
          scale={0.13 + t * 0.22}
        />
      );
    })}
  </group>
);

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const bm = useBreadMats();
  const s = shotAt(f);
  const crumbs = [
    [-0.25, 0.82, 0.14],
    [-0.18, 0.82, 0.18],
    [-0.11, 0.82, 0.12],
    [-0.02, 0.82, 0.17],
    [0.06, 0.82, 0.13],
    [0.14, 0.82, 0.18],
    [0.24, 0.82, 0.15],
  ];

  return (
    <>
      <Set m={d} f={f} />
      <Extras m={d} f={f} x={st.extra} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {/* Sidewalk bakery display table + props for hook / mocked / boom / karma */}
      {(s.name === 'hook' || s.name === 'mocked' || s.name === 'boom' || s.name === 'karma') && (
        <group>
          <DisplayTable bm={bm} p={[-6.05, 0, 5.26]} w={1.04} d={0.56} />
          {s.name === 'hook' && (
            <>
              <BreadSlicer bm={bm} p={[-6.26, 0.812, 5.24]} ry={0.18} sc={0.64} f={f} />
              <Loaf bm={bm} p={[-5.78, 0.812, 5.29]} ry={0.25} sc={0.84} mode="sliced" spread={0.7} f={f} />
            </>
          )}
          {s.name === 'mocked' && (
            <>
              <BreadSlicer bm={bm} p={[-6.26, 0.812, 5.24]} ry={0.18} sc={0.64} f={f} active={false} />
              <Loaf bm={bm} p={[-5.78, 0.812, 5.29]} ry={0.12} sc={0.84} mode="sliced" spread={1.25} f={f} />
              {crumbs.map(([cx, cy, cz], i) => (
                <mesh key={i} geometry={boxG} material={bm.crumb} position={[-5.82 + cx * 0.55, cy, 5.26 + (cz - 0.14)]} scale={[0.025, 0.018, 0.025]} />
              ))}
            </>
          )}
          {(s.name === 'boom' || s.name === 'karma') && (
            <>
              <BreadSlicer bm={bm} p={[-6.26, 0.812, 5.24]} ry={0.18} sc={0.62} f={f} showWaxRoll />
              <Loaf bm={bm} p={[-5.76, 0.812, 5.19]} ry={0.12} sc={0.8} mode="wrapped" wrapK={1} f={f} />
              <Loaf bm={bm} p={[-5.78, 0.812, 5.4]} ry={-0.18} sc={0.78} mode="wrapped" wrapK={1} f={f} />
              <AFrameBoard
                bm={bm}
                p={[-4.46, 0, 5.16]}
                ry={0.34}
                mat={s.name === 'boom' ? bm.soldOut : bm.karmaBoard}
              />
            </>
          )}
        </group>
      )}

      {/* Grocery interior cutting table for whole / pins */}
      {(s.name === 'whole' || s.name === 'pins') && (
        <group>
          <DisplayTable bm={bm} p={[0.0, 0, -1.55]} w={1.0} d={0.56} />
          {s.name === 'whole' && (
            <>
              <Loaf bm={bm} p={[-0.2, 0.812, -1.54]} ry={0.12} sc={0.94} mode="crooked" f={f} />
              <Loaf bm={bm} p={[0.25, 0.812, -1.58]} ry={-0.25} sc={0.86} mode="whole" f={f} />
            </>
          )}
          {s.name === 'pins' && (
            <>
              <Loaf bm={bm} p={[0.0, 0.812, -1.55]} ry={0.15} sc={1.02} mode="pins" f={f} />
              <TrashBin bm={bm} p={[1.12, 0, -1.55]} tossedK={st.tossK} f={f} />
            </>
          )}
        </group>
      )}

      {/* Workshop bench hero props (top y = 0.915, bench x = 10.25..12.55, z = -1.46..-0.74) */}
      {s.name === 'fire' && (
        <group>
          <BreadSlicer bm={bm} p={[11.25, 0.915, -1.04]} ry={0.15} sc={0.86} f={f} active={false} />
          <mesh geometry={planeG} material={bm.bpChar} position={[11.92, 0.924, -0.96]} rotation={[-Math.PI / 2, 0, 0.24]} scale={[0.54, 0.4, 1]} />
          <WorkshopFire bm={bm} p={[11.28, 0.96, -0.82]} f={f} />
        </group>
      )}
      {s.name === 'turn' && (
        <group>
          <BreadSlicer bm={bm} p={[11.08, 0.915, -1.0]} ry={0.18} sc={0.86} f={f} showWaxRoll active />
          <mesh geometry={planeG} material={bm.bpClean} position={[11.72, 0.924, -1.16]} rotation={[-Math.PI / 2, 0, -0.18]} scale={[0.48, 0.34, 1]} />
          <Loaf bm={bm} p={[11.62, 0.915, -0.82]} ry={0.16} sc={0.96} mode="wrapped" wrapK={st.wrapK} f={f} />
          {/* Crisp eureka lightbulb with radial cartoon rays over Otto inside workshop */}
          {st.bulbOn && (
            <group position={[12.14, 2.08 + Math.sin(s.lf * 0.28) * 0.03, -0.16]} scale={0.15 * pop(st.bulbPop)}>
              <mesh geometry={sphG} material={bm.bulbGlow} scale={0.95} />
              <mesh geometry={cylG} material={bm.iron} position={[0, -0.92, 0]} scale={[0.38, 0.48, 0.38]} />
              {[-1.1, -0.55, 0, 0.55, 1.1].map((ang, i) => (
                <mesh
                  key={i}
                  geometry={boxG}
                  material={bm.flameCore}
                  position={[Math.sin(ang) * 1.48, Math.cos(ang) * 1.48, 0]}
                  rotation={[0, 0, -ang]}
                  scale={[0.14, 0.55, 0.1]}
                />
              ))}
            </group>
          )}
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
