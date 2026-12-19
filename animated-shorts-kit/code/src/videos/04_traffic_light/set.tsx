// Set composition & custom 1923 Garrett Morgan traffic signal props for 04_traffic_light (zero engine edits).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt, type V3} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '04_traffic_light_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 20);
const sphG = new THREE.SphereGeometry(1, 16, 12);
const torG = new THREE.TorusGeometry(0.42, 0.045, 8, 20);
const planeG = new THREE.PlaneGeometry(1, 1);

const makeTextTex = (top: string, sub: string, bg: string, fg: string, border: string) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = border;
  g.lineWidth = 18;
  g.strokeRect(14, 14, c.width - 28, c.height - 28);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = fg;
  g.font = 'bold 124px Georgia, serif';
  g.fillText(top, c.width / 2, sub ? 112 : 128);
  if (sub) {
    g.font = 'bold 46px Georgia, serif';
    g.fillStyle = border;
    g.fillText(sub, c.width / 2, 198);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const makeBlueprintTex = () => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1e4678';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(220,240,255,0.35)';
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
  g.strokeStyle = '#ffffff';
  g.lineWidth = 6;
  g.strokeRect(208, 48, 96, 288);
  for (const cy of [108, 192, 276]) {
    g.beginPath();
    g.arc(256, cy, 30, 0, Math.PI * 2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const useSignalMats = () =>
  useMemo(() => {
    const stopTex = makeTextTex('STOP', '', '#b72822', '#fff9ec', '#f6c85f');
    const goTex = makeTextTex('GO', '', '#1d7a47', '#fff9ec', '#f6c85f');
    const dealTex = makeTextTex('$40,000', 'GE PATENT · 1923', '#1f3f3a', '#fff8e6', '#f6c85f');
    const yearTex = makeTextTex('1923', 'CLEVELAND, OH', '#1f3f3a', '#fff8e6', '#f6c85f');
    const bpTex = makeBlueprintTex();
    return {
      pole: lookToon({color: '#2c2f38'}),
      housing: lookToon({color: '#d9a134', emissive: '#2e1d05'}, 1.1),
      housingDark: lookToon({color: '#1e2128'}),
      wood: lookToon({color: '#8f5930'}),
      woodDark: lookToon({color: '#563118'}),
      redOn: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 0.25, 0.18)}),
      redOff: lookToon({color: '#591e1d'}),
      yellowOn: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.85, 0.25)}),
      yellowOff: lookToon({color: '#6b5a1e'}),
      greenOn: new THREE.MeshBasicMaterial({color: new THREE.Color(0.25, 2.0, 0.65)}),
      greenOff: lookToon({color: '#1d4d32'}),
      rayYellow: new THREE.MeshBasicMaterial({color: '#ffe866'}),
      smoke: new THREE.MeshBasicMaterial({color: '#ece7df', transparent: true, opacity: 0.78}),
      spark: new THREE.MeshBasicMaterial({color: '#ffaa22'}),
      stopSign: stopTex ? lookToon({map: stopTex}) : lookToon({color: '#b72822'}),
      goSign: goTex ? lookToon({map: goTex}) : lookToon({color: '#1d7a47'}),
      dealSign: dealTex ? lookToon({map: dealTex}) : lookToon({color: '#1f3f3a'}),
      yearSign: yearTex ? lookToon({map: yearTex}) : lookToon({color: '#1f3f3a'}),
      bp: bpTex ? lookToon({map: bpTex}) : lookToon({color: '#1e4678'}),
    };
  }, []);

type SM = ReturnType<typeof useSignalMats>;

/** Old 1920s manual 2-way STOP/GO signal (instant flip, zero yellow warning!) */
const OldTwoWaySignal: React.FC<{sm: SM; p: V3; isStop: boolean}> = ({sm, p, isStop}) => (
  <group position={p}>
    {/* Stop pole cleanly below sign board so it never pokes through STOP/GO lettering */}
    <mesh geometry={cylG} material={sm.pole} position={[0, 1.21, 0]} scale={[0.072, 2.42, 0.072]} castShadow />
    <mesh geometry={cylG} material={sm.housing} position={[0, 2.41, 0]} scale={[0.1, 0.06, 0.1]} />
    <mesh geometry={cylG} material={sm.pole} position={[0, 0.08, 0]} scale={[0.18, 0.16, 0.18]} castShadow />
    {/* Flipping paddle board */}
    <group position={[0, 2.69, 0]} rotation={[0, isStop ? 0 : Math.PI, 0]}>
      <mesh
        geometry={boxG}
        material={[sm.housingDark, sm.housingDark, sm.housingDark, sm.housingDark, sm.stopSign, sm.goSign]}
        scale={[0.98, 0.5, 0.08]}
        castShadow
      />
    </group>
    <mesh geometry={cylG} material={sm.housing} position={[0, 2.97, 0]} scale={[0.065, 0.06, 0.065]} />
    <mesh geometry={sphG} material={isStop ? sm.redOn : sm.greenOn} position={[0, 3.1, 0]} scale={0.12} />
  </group>
);

/** Garrett Morgan's 3-position glowing traffic light (red / yellow / green) */
const ThreeColorSignal: React.FC<{
  sm: SM;
  p: V3;
  sc?: number;
  ry?: number;
  active: 'red' | 'yellow' | 'green';
  onStand?: boolean;
  showRays?: boolean;
}> = ({sm, p, sc = 1, ry = 0, active, onStand = true, showRays = false}) => (
  <group position={p} rotation={[0, ry, 0]} scale={sc}>
    {onStand && (
      <>
        <mesh geometry={cylG} material={sm.pole} position={[0, 1.05, 0]} scale={[0.075, 2.1, 0.075]} castShadow />
        <mesh geometry={cylG} material={sm.pole} position={[0, 0.08, 0]} scale={[0.19, 0.16, 0.19]} castShadow />
      </>
    )}
    <group position={[0, onStand ? 2.6 : 0.46, 0]}>
      {/* Classic brass-gold rounded lantern housing */}
      <mesh geometry={boxG} material={sm.housing} position={[0, 0, 0]} scale={[0.42, 0.94, 0.34]} castShadow />
      <mesh geometry={boxG} material={sm.housingDark} position={[0, 0, 0.03]} scale={[0.36, 0.86, 0.31]} />
      <mesh geometry={cylG} material={sm.housing} position={[0, 0.51, 0]} scale={[0.18, 0.08, 0.18]} />
      {/* Three glowing lenses offset forward cleanly to prevent Z-clipping */}
      <mesh
        geometry={sphG}
        material={active === 'red' ? sm.redOn : sm.redOff}
        position={[0, 0.27, 0.19]}
        scale={[0.115, 0.115, 0.06]}
      />
      <mesh
        geometry={sphG}
        material={active === 'yellow' ? sm.yellowOn : sm.yellowOff}
        position={[0, 0.0, 0.19]}
        scale={[0.115, 0.115, 0.06]}
      />
      <mesh
        geometry={sphG}
        material={active === 'green' ? sm.greenOn : sm.greenOff}
        position={[0, -0.27, 0.19]}
        scale={[0.115, 0.115, 0.06]}
      />
      {/* Visor hoods */}
      {[0.27, 0.0, -0.27].map((ly, i) => (
        <mesh key={i} geometry={boxG} material={sm.housingDark} position={[0, ly + 0.115, 0.23]} scale={[0.22, 0.025, 0.12]} />
      ))}
      {/* Crisp cartoon rays around active yellow lens */}
      {showRays && active === 'yellow' &&
        [-1.3, -0.65, 0, 0.65, 1.3, -2.1, 2.1].map((ang, i) => (
          <mesh
            key={i}
            geometry={boxG}
            material={sm.rayYellow}
            position={[Math.sin(ang) * 0.26, Math.cos(ang) * 0.26, 0.22]}
            rotation={[0, 0, -ang]}
            scale={[0.028, 0.13, 0.02]}
          />
        ))}
    </group>
  </group>
);

/** Compact horse-cart crash debris placed on the left curb/gutter side, never between camera & cast */
const CrashEffects: React.FC<{sm: SM; f: number; p: V3}> = ({sm, f, p}) => (
  <group position={p}>
    {/* Tilted wooden horse-cart wheel + axle plank */}
    <group position={[0, 0.42, 0]} rotation={[0.12, 0.32, 0.25]}>
      <mesh geometry={torG} material={sm.wood} castShadow />
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} geometry={boxG} material={sm.woodDark} rotation={[0, 0, (i * Math.PI) / 4]} scale={[0.78, 0.045, 0.04]} />
      ))}
    </group>
    <mesh geometry={boxG} material={sm.wood} position={[0.28, 0.24, -0.05]} rotation={[0.08, 0.18, 0.58]} scale={[0.95, 0.09, 0.07]} castShadow />
    <mesh geometry={boxG} material={sm.woodDark} position={[-0.22, 0.16, 0.08]} rotation={[0.04, -0.25, -0.22]} scale={[0.72, 0.08, 0.07]} castShadow />
    {/* Compact rising cartoon steam puffs off the cart wheel/radiator */}
    {Array.from({length: 3}, (_, i) => {
      const t = (f * 0.04 + i * 0.33) % 1;
      return (
        <mesh
          key={i}
          geometry={sphG}
          material={sm.smoke}
          position={[Math.sin(i * 2.1 + f * 0.08) * 0.18, 0.72 + t * 0.75, -0.08]}
          scale={0.09 + t * 0.11}
        />
      );
    })}
    {/* Crisp small impact sparks right above the broken cart wheel */}
    {[-0.55, 0.55].map((ang, i) => (
      <mesh
        key={i}
        geometry={boxG}
        material={sm.spark}
        position={[ang * 0.22, 0.8 + Math.sin(f * 0.5 + i) * 0.04, 0.08]}
        rotation={[0, 0, ang + f * 0.03]}
        scale={[0.045, 0.24, 0.03]}
      />
    ))}
  </group>
);

/** Clean 1923 Cleveland placard covering the grocery set's default 1937 chalkboard */
const Year1923Placard: React.FC<{sm: SM}> = ({sm}) => (
  <group position={[2.68, 0, 5.22]} rotation={[0, -0.06, 0]}>
    <mesh geometry={boxG} material={sm.woodDark} position={[0, 0.5, -0.04]} scale={[0.08, 1.0, 0.06]} castShadow />
    <mesh
      geometry={boxG}
      material={[sm.woodDark, sm.woodDark, sm.woodDark, sm.woodDark, sm.yearSign, sm.woodDark]}
      position={[0, 0.55, 0.02]}
      scale={[0.98, 1.08, 0.06]}
      castShadow
    />
  </group>
);

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sm = useSignalMats();
  const s = shotAt(f);

  return (
    <>
      <Set m={d} f={f} />
      <Extras m={d} f={f} x={st.extra} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}

      {/* Period-accurate 1923 placard covers engine store set's default 1937 chalkboard */}
      <Year1923Placard sm={sm} />

      {/* Street chaos beats: old 2-way STOP/GO signal & grounded crash cart debris behind sidewalk cast */}
      {(s.name === 'hook' || s.name === 'chaos' || s.name === 'panic') && (
        <>
          <OldTwoWaySignal sm={sm} p={[1.95, 0, 7.1]} isStop={st.oldStop} />
          <CrashEffects sm={sm} f={f} p={[-1.95, 0, 5.75]} />
        </>
      )}

      {/* Workshop beats: Garrett Morgan's glowing 3-position tabletop signal */}
      {(s.name === 'build' || s.name === 'turn') && (
        <group>
          <mesh geometry={boxG} material={sm.housingDark} position={[11.18, 0.945, -0.98]} scale={[0.56, 0.06, 0.44]} castShadow />
          <ThreeColorSignal
            sm={sm}
            p={[11.18, 0.97, -0.98]}
            sc={0.95}
            ry={0.14}
            active={st.signalColor}
            onStand={false}
            showRays={s.name === 'turn'}
          />
          <mesh
            geometry={planeG}
            material={sm.bp}
            position={[11.82, 0.924, -1.04]}
            rotation={[-Math.PI / 2, 0, -0.18]}
            scale={[0.52, 0.38, 1]}
          />
        </group>
      )}

      {/* Payoff & loop beats: tall glowing 3-color street signal + GE $40,000 sign */}
      {(s.name === 'boom' || s.name === 'loop') && (
        <>
          <ThreeColorSignal
            sm={sm}
            p={[2.0, 0, 7.1]}
            sc={1.08}
            ry={-0.18}
            active={st.signalColor}
            onStand
            showRays={s.name === 'loop'}
          />
          {s.name === 'boom' && (
            <group position={[-1.72, 0, 5.22]} rotation={[0, 0.12, 0]}>
              <mesh geometry={boxG} material={sm.woodDark} position={[0, 0.68, -0.05]} scale={[0.08, 1.36, 0.06]} castShadow />
              <mesh
                geometry={boxG}
                material={[sm.woodDark, sm.woodDark, sm.woodDark, sm.woodDark, sm.dealSign, sm.woodDark]}
                position={[0, 1.68, 0]}
                scale={[1.28, 0.66, 0.07]}
                castShadow
              />
            </group>
          )}
        </>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
