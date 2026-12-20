// Set composition & custom 1930s-1949 props for 05_streetcar_scandal (zero engine edits).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {Streetcar, Rails, SnowGround, Weather} from '../../engine/kits/streetcar/streetcar';
import {shotAt, type V3} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '05_streetcar_scandal_bed.mp3',
};

export const useSetData = () => null;

const boxG = new THREE.BoxGeometry(1, 1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 20);
const torG = new THREE.TorusGeometry(0.28, 0.11, 10, 22);
const sphG = new THREE.SphereGeometry(1, 14, 10);

const makeSignTex = (top: string, sub: string, bg: string, fg: string, border: string, topSize = 112) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = border;
  g.lineWidth = 20;
  g.strokeRect(14, 14, c.width - 28, c.height - 28);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = fg;
  let fs = topSize;
  g.font = `900 ${fs}px Impact, "Arial Black", sans-serif`;
  while (g.measureText(top).width > 560 && fs > 36) {
    fs -= 4;
    g.font = `900 ${fs}px Impact, "Arial Black", sans-serif`;
  }
  g.fillText(top, c.width / 2, sub ? 132 : 164);
  if (sub) {
    let sfs = 48;
    g.font = `900 ${sfs}px Impact, "Arial Black", sans-serif`;
    while (g.measureText(sub).width > 560 && sfs > 22) {
      sfs -= 2;
      g.font = `900 ${sfs}px Impact, "Arial Black", sans-serif`;
    }
    g.fillStyle = border;
    g.fillText(sub, c.width / 2, 236);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const useScandalMats = () =>
  useMemo(() => {
    const sold = makeSignTex('SOLD', '45 U.S. CITIES', '#1d3c34', '#fff8e8', '#f2c23a', 140);
    const twist = makeSignTex('GM · FIRESTONE', 'STANDARD OIL', '#24232d', '#fff8e8', '#e8a83a', 76);
    const guilty = makeSignTex('GUILTY', 'CONSPIRACY · 1949', '#8f1d1d', '#fff8e8', '#f2c23a', 132);
    const fineCorp = makeSignTex('$5,000', 'PER COMPANY', '#24232d', '#fff8e8', '#e85b3a', 128);
    const fineOne = makeSignTex('$1', 'EXECUTIVE FINE', '#165a3c', '#fffef4', '#f2c23a', 184);
    const busBanner = makeSignTex('CITY BUS', 'NO STREETCARS', '#234a31', '#fff8e6', '#f2c23a', 96);
    const coinFace = makeSignTex('$1', '', '#e8ba3a', '#5a3b08', '#fff1a8', 190);
    return {
      wood: lookToon({color: '#6b4226'}),
      woodDark: lookToon({color: '#3f2616'}),
      rail: lookToon({color: '#888a94'}),
      rubber: lookToon({color: '#1e1c22'}),
      busGreen: lookToon({color: '#386648'}, 0.9),
      busCream: lookToon({color: '#f2e8c9'}),
      busDark: lookToon({color: '#25322e'}),
      lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.7, 1.1)}),
      smoke: new THREE.MeshBasicMaterial({color: '#3f3d44', transparent: true, opacity: 0.72}),
      gold: lookToon({color: '#e8b63a', emissive: '#382605'}, 1.2),
      sold: sold ? lookToon({map: sold}) : lookToon({color: '#1d3c34'}),
      twist: twist ? lookToon({map: twist}) : lookToon({color: '#24232d'}),
      guilty: guilty ? lookToon({map: guilty}) : lookToon({color: '#8f1d1d'}),
      fineCorp: fineCorp ? lookToon({map: fineCorp}) : lookToon({color: '#24232d'}),
      fineOne: fineOne ? lookToon({map: fineOne}) : lookToon({color: '#b8861e'}),
      busBanner: busBanner ? lookToon({map: busBanner}) : lookToon({color: '#2f5a3a'}),
      coinFace: coinFace ? lookToon({map: coinFace}) : lookToon({color: '#e8b63a'}),
    };
  }, []);

type SM = ReturnType<typeof useScandalMats>;

/** Signpost whose wooden pole sits cleanly behind the sign face so letters are never occluded. */
const SignBoard: React.FC<{
  sm: SM;
  face: THREE.Material;
  p: V3;
  w?: number;
  h?: number;
  postH?: number;
  ry?: number;
}> = ({sm, face, p, w = 1.9, h = 0.95, postH = 1.85, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={boxG} material={sm.woodDark} position={[0, postH / 2, -0.06]} scale={[0.1, postH, 0.08]} castShadow />
    <mesh
      geometry={boxG}
      material={[sm.woodDark, sm.woodDark, sm.woodDark, sm.woodDark, face, sm.woodDark]}
      position={[0, postH + h * 0.25, 0]}
      scale={[w, h, 0.08]}
      castShadow
    />
  </group>
);

const TireStack: React.FC<{sm: SM; p: V3}> = ({sm, p}) => (
  <group position={p}>
    {[0.12, 0.34, 0.56].map((y, i) => (
      <mesh
        key={i}
        geometry={torG}
        material={sm.rubber}
        position={[i === 2 ? 0.04 : 0, y, 0]}
        rotation={[Math.PI / 2, 0, i * 0.5]}
        castShadow
      />
    ))}
  </group>
);

/** Boxy 1940s GM-style green & cream diesel city bus puffing exhaust smoke over ripped rails. */
const DieselBus: React.FC<{sm: SM; p: V3; f: number}> = ({sm, p, f}) => (
  <group position={p}>
    {/* Chassis + green lower body + cream upper windows */}
    <mesh geometry={boxG} material={sm.busGreen} position={[0, 0.98, 0]} scale={[7.2, 1.25, 2.25]} castShadow receiveShadow />
    <mesh geometry={boxG} material={sm.busCream} position={[0, 2.02, 0]} scale={[7.15, 0.88, 2.2]} castShadow />
    <mesh geometry={boxG} material={sm.busGreen} position={[0, 2.52, 0]} scale={[7.25, 0.22, 2.28]} castShadow />
    {/* Windows along camera-facing +Z side */}
    {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => (
      <mesh key={i} geometry={boxG} material={sm.busDark} position={[x, 2.02, 1.12]} scale={[0.92, 0.62, 0.04]} />
    ))}
    {/* Roof-mounted CITY BUS billboard so text reads 100% clear above foreground citizens */}
    <mesh
      geometry={boxG}
      material={[sm.busGreen, sm.busGreen, sm.busGreen, sm.busGreen, sm.busBanner, sm.busGreen]}
      position={[0, 3.05, 1.05]}
      scale={[3.4, 0.88, 0.1]}
      castShadow
    />
    {/* Wheels */}
    {[-2.25, 2.25].map((x) =>
      [-1.08, 1.08].map((z) => (
        <mesh key={`${x}_${z}`} geometry={cylG} material={sm.rubber} position={[x, 0.42, z]} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 0.24, 0.42]} castShadow />
      ))
    )}
    {/* Headlights on right front */}
    {[-0.72, 0.72].map((z) => (
      <mesh key={z} geometry={sphG} material={sm.lamp} position={[3.62, 0.82, z]} scale={[0.08, 0.14, 0.14]} />
    ))}
    {/* Diesel smoke puffs from tailpipe (left rear, clear of foreground cast) */}
    {Array.from({length: 4}, (_, i) => {
      const t = (f * 0.035 + i * 0.25) % 1;
      return (
        <mesh
          key={i}
          geometry={sphG}
          material={sm.smoke}
          position={[-3.75 - t * 0.9, 0.95 + t * 2.1, 0.25]}
          scale={0.18 + t * 0.34}
        />
      );
    })}
  </group>
);

const RippedRailDebris: React.FC<{sm: SM; p: V3}> = ({sm, p}) => (
  <group position={p}>
    {[-1.5, -0.5, 0.6, 1.6].map((x, i) => (
      <mesh
        key={i}
        geometry={boxG}
        material={sm.wood}
        position={[x, 0.06, (i % 2 === 0 ? -0.08 : 0.12)]}
        rotation={[0, i * 0.28 - 0.3, 0.06]}
        scale={[0.26, 0.11, 1.85]}
        castShadow
      />
    ))}
    <mesh geometry={boxG} material={sm.rail} position={[-0.7, 0.14, -0.35]} rotation={[0.04, 0.22, 0.12]} scale={[2.6, 0.06, 0.09]} castShadow />
    <mesh geometry={boxG} material={sm.rail} position={[1.1, 0.12, 0.25]} rotation={[-0.03, -0.18, -0.08]} scale={[2.3, 0.06, 0.09]} castShadow />
  </group>
);

const GavelProp: React.FC<{sm: SM; p: V3; f: number}> = ({sm, p, f}) => {
  const swing = Math.sin(f * 0.14) * 0.16;
  return (
    <group position={p} rotation={[0, -0.15, -0.25 + swing]}>
      <mesh geometry={cylG} material={sm.wood} position={[0, 0.32, 0]} scale={[0.04, 0.64, 0.04]} castShadow />
      <mesh geometry={cylG} material={sm.woodDark} position={[0, 0.62, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.12, 0.38, 0.12]} castShadow />
    </group>
  );
};

const CoinStack: React.FC<{sm: SM; p: V3; count: number}> = ({sm, p, count}) => (
  <group position={p}>
    {Array.from({length: count}, (_, i) => (
      <mesh key={i} geometry={cylG} material={sm.gold} position={[0, 0.04 + i * 0.085, 0]} scale={[0.22, 0.075, 0.22]} castShadow />
    ))}
  </group>
);

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const sm = useScandalMats();
  const s = shotAt(f);

  return (
    <>
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {!st.rippedTracks && <Rails z={9.75} wireY={5.45} />}
      <SnowGround k={st.snowGround} />
      {st.tram && <Streetcar t={st.tram} />}
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {st.rippedTracks && <RippedRailDebris sm={sm} p={[22.0, 0, 10.85]} />}
      {st.showBus && <DieselBus sm={sm} p={[22.1, 0, 9.55]} f={f} />}

      {/* Beat 03: Mystery buyout across 45 American cities */}
      {s.name === 'plot' && (
        <>
          <SignBoard sm={sm} face={sm.sold} p={[22.0, 0, 5.1]} w={2.15} h={1.08} postH={2.05} />
          <CoinStack sm={sm} p={[20.55, 0, 6.2]} count={6} />
        </>
      )}

      {/* Beat 04: Corporate twist reveal */}
      {s.name === 'twist' && (
        <>
          <SignBoard sm={sm} face={sm.twist} p={[22.0, 0, 5.1]} w={2.55} h={1.15} postH={2.05} />
          <TireStack sm={sm} p={[20.2, 0, 6.0]} />
          <CoinStack sm={sm} p={[23.8, 0, 6.1]} count={8} />
        </>
      )}

      {/* Beat 06: 1949 federal jury conviction */}
      {s.name === 'court' && (
        <>
          <SignBoard sm={sm} face={sm.guilty} p={[22.0, 0, 5.1]} w={2.45} h={1.18} postH={2.05} />
          <GavelProp sm={sm} p={[20.52, 0, 6.1]} f={f} />
        </>
      )}

      {/* Beat 07: Punchline — $5,000 per corporation vs $1 for the executive */}
      {s.name === 'fine' && (
        <>
          <SignBoard sm={sm} face={sm.fineCorp} p={[20.95, 0, 5.15]} w={1.68} h={0.92} postH={2.05} ry={0.08} />
          <SignBoard sm={sm} face={sm.fineOne} p={[23.05, 0, 5.15]} w={1.45} h={0.92} postH={2.05} ry={-0.08} />
          <CoinStack sm={sm} p={[23.2, 0, 6.1]} count={1} />
        </>
      )}

      <Weather w={st.weather} f={f} cam={cam} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
