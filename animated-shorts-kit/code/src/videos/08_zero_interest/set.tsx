// Set composition & high-contrast TV-readable 0% interest trap props for 08_zero_interest (zero engine edits).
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
  bed: '08_zero_interest_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const planeG = new THREE.PlaneGeometry(1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 20);

const makeCanvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const useZeroMats = () =>
  useMemo(() => {
    const hookTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 26;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#181414';
      g.fillRect(38, 38, w - 76, 96);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 58px Arial, sans-serif';
      g.fillText('0% INTEREST', w / 2, 88);
      g.fillStyle = '#181414';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('TRAP!', w / 2, 232);
      g.fillStyle = '#c81f1f';
      g.font = '900 104px Arial, sans-serif';
      g.fillText('$100 → $129', w / 2, 376);
    });

    const baitTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#f8faf8';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#156a43';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#156a43';
      g.fillRect(34, 34, w - 68, 86);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = '900 50px Arial, sans-serif';
      g.fillText('STORE PROMISE', w / 2, 78);
      g.fillStyle = '#181414';
      g.font = '900 92px Arial, sans-serif';
      g.fillText('$100 PHONE', w / 2, 206);
      g.fillStyle = '#156a43';
      g.font = '900 92px Arial, sans-serif';
      g.fillText('$0 DOWN', w / 2, 336);
      g.fillStyle = '#c81f1f';
      g.font = '900 36px Arial, sans-serif';
      g.fillText('0% FOR 12 MONTHS*', w / 2, 424);
    });

    const makeCalTex = (mo: number, late: boolean) =>
      makeCanvasTex(640, 480, (g, w, h) => {
        g.fillStyle = late ? '#1a1014' : '#f8faf8';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = late ? '#ef4444' : '#156a43';
        g.lineWidth = 26;
        g.strokeRect(14, 14, w - 28, h - 28);
        g.fillStyle = late ? '#c81f1f' : '#156a43';
        g.fillRect(34, 34, w - 68, 92);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = '#ffffff';
        g.font = '900 54px Arial, sans-serif';
        g.fillText(late ? 'MONTH 12 — ALERT' : 'ON-TIME PAYMENTS', w / 2, 82);
        g.fillStyle = late ? '#ffe033' : '#181414';
        g.font = '900 132px Arial, sans-serif';
        g.fillText(late ? 'LATE!' : `MO ${mo}/12`, w / 2, 250);
        g.fillStyle = late ? '#ef4444' : '#156a43';
        g.font = '900 62px Arial, sans-serif';
        g.fillText(late ? '1 SINGLE DAY!' : '$0 EXTRA PAID', w / 2, 392);
      });

    const clauseTex = makeCanvasTex(640, 500, (g, w, h) => {
      g.fillStyle = '#181920';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#c81f1f';
      g.fillRect(36, 36, w - 72, 84);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('*TINY FINE PRINT*', w / 2, 78);
      g.fillStyle = '#ffffff';
      g.font = '900 62px Arial, sans-serif';
      g.fillText('BACKDATED', w / 2, 198);
      g.fillStyle = '#ff5757';
      g.font = '900 138px Arial, sans-serif';
      g.fillText('29% APR', w / 2, 326);
      g.fillStyle = '#ffe033';
      g.font = '900 48px Arial, sans-serif';
      g.fillText('FROM DAY ONE!', w / 2, 434);
    });

    const billTex = makeCanvasTex(480, 740, (g, w, h) => {
      g.fillStyle = '#faf8f2';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#232022';
      g.lineWidth = 10;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#c81f1f';
      g.font = '900 42px monospace';
      g.fillText('BANK STATEMENT', w / 2, 60);
      g.strokeStyle = '#333033';
      g.setLineDash([12, 10]);
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(32, 98);
      g.lineTo(w - 32, 98);
      g.stroke();
      g.setLineDash([]);
      g.textAlign = 'left';
      g.font = 'bold 34px monospace';
      const rows: [string, string][] = [
        ['PHONE PRICE', '$100.00'],
        ['MO 1-11 PAID', 'ON TIME'],
        ['MO 12 LATE', '1 DAY'],
        ['29% X 12 MO', '+$29.00'],
      ];
      rows.forEach(([k, v], i) => {
        const y = 162 + i * 74;
        g.fillStyle = i >= 2 ? '#b91c1c' : '#141214';
        g.fillText(k, 32, y);
        g.textAlign = 'right';
        g.fillText(v, w - 32, y);
        g.textAlign = 'left';
      });
      g.strokeStyle = '#141214';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(32, 464);
      g.lineTo(w - 32, 464);
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#b91c1c';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('NEW TOTAL DUE', w / 2, 526);
      g.font = '900 112px Arial, sans-serif';
      g.fillText('$129', w / 2, 622);
      g.font = '900 42px Arial, sans-serif';
      g.fillText('+$29 BACKDATED!', w / 2, 698);
    });

    const mathTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#c81f1f';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 26;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 54px Arial, sans-serif';
      g.fillText('YOUR $100 PHONE', w / 2, 92);
      g.fillStyle = '#ffffff';
      g.font = '900 120px Arial, sans-serif';
      g.fillText('$100 → $129', w / 2, 248);
      g.fillStyle = '#181414';
      g.fillRect(72, 344, w - 144, 88);
      g.fillStyle = '#ffe033';
      g.font = '900 56px Arial, sans-serif';
      g.fillText('+$29 PENALTY!', w / 2, 388);
    });

    const loopTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#181920';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 26;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = '900 54px Arial, sans-serif';
      g.fillText('READ THE FINE PRINT?', w / 2, 102);
      g.fillStyle = '#156a43';
      g.fillRect(58, 178, 240, 144);
      g.fillStyle = '#c81f1f';
      g.fillRect(342, 178, 240, 144);
      g.fillStyle = '#ffffff';
      g.font = '900 84px Arial, sans-serif';
      g.fillText('YES', 178, 250);
      g.fillText('NO', 462, 250);
      g.fillStyle = '#ffe033';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('COMMENT BELOW!', w / 2, 398);
    });

    const phoneTex = makeCanvasTex(256, 420, (g, w, h) => {
      g.fillStyle = '#11151f';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#9aa5be';
      g.lineWidth = 14;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = '#156a43';
      g.fillRect(30, 62, w - 60, 120);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 56px Arial, sans-serif';
      g.fillText('0%', w / 2, 122);
      g.fillStyle = '#ffffff';
      g.font = '900 44px Arial, sans-serif';
      g.fillText('$100', w / 2, 258);
      g.fillStyle = '#ef4444';
      g.font = '900 30px Arial, sans-serif';
      g.fillText('DAY 1 LATE', w / 2, 336);
    });

    const cals = Array.from({length: 11}, (_, i) => {
      const t = makeCalTex(i + 1, false);
      return t ? lookToon({map: t}) : lookToon({color: '#f8faf8'});
    });
    const lateTex = makeCalTex(12, true);

    return {
      wood: lookToon({color: '#9c6638'}),
      woodDark: lookToon({color: '#5c381c'}),
      steel: lookToon({color: '#2c2f38'}),
      gold: lookToon({color: '#f2c230'}),
      goldEdge: lookToon({color: '#c99712'}),
      phoneBody: lookToon({color: '#1b1f29'}),
      phoneScreen: phoneTex ? lookToon({map: phoneTex}) : lookToon({color: '#156a43'}),
      hook: hookTex ? lookToon({map: hookTex}) : lookToon({color: '#ffe033'}),
      bait: baitTex ? lookToon({map: baitTex}) : lookToon({color: '#f8faf8'}),
      cals,
      late: lateTex ? lookToon({map: lateTex}) : lookToon({color: '#c81f1f'}),
      clause: clauseTex ? lookToon({map: clauseTex}) : lookToon({color: '#181920'}),
      bill: billTex ? lookToon({map: billTex}) : lookToon({color: '#faf8f2'}),
      math: mathTex ? lookToon({map: mathTex}) : lookToon({color: '#c81f1f'}),
      loop: loopTex ? lookToon({map: loopTex}) : lookToon({color: '#181920'}),
      slotDark: lookToon({color: '#221e20'}),
    };
  }, []);

type ZM = ReturnType<typeof useZeroMats>;

const DisplayTable: React.FC<{zm: ZM; p: V3; w?: number; d?: number; h?: number}> = ({zm, p, w = 1.06, d = 0.46, h = 0.62}) => {
  const legH = h - 0.06;
  return (
    <group position={p}>
      {[
        [-w / 2 + 0.07, -d / 2 + 0.07],
        [w / 2 - 0.07, -d / 2 + 0.07],
        [-w / 2 + 0.07, d / 2 - 0.07],
        [w / 2 - 0.07, d / 2 - 0.07],
      ].map(([lx, lz], i) => (
        <mesh key={i} geometry={boxG} material={zm.woodDark} position={[lx, legH / 2, lz]} scale={[0.07, legH, 0.07]} castShadow />
      ))}
      <mesh geometry={boxG} material={zm.wood} position={[0, h - 0.03, 0]} scale={[w, 0.06, d]} castShadow receiveShadow />
      <mesh geometry={boxG} material={zm.woodDark} position={[0, h * 0.3, 0]} scale={[w - 0.14, 0.035, d - 0.14]} />
    </group>
  );
};

// Post sits behind the sign plate so InkPass never slices across text.
const SignBoard: React.FC<{
  zm: ZM;
  p: V3;
  w: number;
  h: number;
  yCenter: number;
  mat: THREE.Material;
  ry?: number;
  postH?: number;
}> = ({zm, p, w, h, yCenter, mat, ry = 0, postH}) => {
  const ph = postH ?? yCenter;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={boxG} material={zm.steel} position={[0, 0.025, -0.07]} scale={[0.38, 0.05, 0.28]} castShadow />
      <mesh geometry={boxG} material={zm.steel} position={[0, ph / 2, -0.07]} scale={[0.055, ph, 0.055]} castShadow />
      <mesh geometry={boxG} material={zm.steel} position={[0, yCenter, -0.02]} scale={[w + 0.06, h + 0.06, 0.04]} castShadow />
      <mesh geometry={planeG} material={mat} position={[0, yCenter, 0.008]} scale={[w, h, 1]} />
    </group>
  );
};

const PhoneProp: React.FC<{zm: ZM; p: V3; s?: number; ry?: number}> = ({zm, p, s = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s}>
    <mesh geometry={boxG} material={zm.phoneBody} position={[0, 0.23, 0]} scale={[0.28, 0.46, 0.045]} castShadow />
    <mesh geometry={planeG} material={zm.phoneScreen} position={[0, 0.23, 0.024]} scale={[0.25, 0.42, 1]} />
  </group>
);

const CoinStacks: React.FC<{zm: ZM; p: V3; k: number}> = ({zm, p, k}) => {
  const h = 0.06 + k * 0.56;
  return (
    <group position={p}>
      {[
        [-0.22, 0, 0.65],
        [0, 0.04, 1.0],
        [0.22, -0.02, 0.82],
      ].map(([ox, oz, mult], i) => (
        <group key={i} position={[ox, 0, oz]}>
          <mesh geometry={cylG} material={zm.goldEdge} position={[0, (h * mult) / 2, 0]} scale={[0.1, h * mult, 0.1]} castShadow />
          <mesh geometry={cylG} material={zm.gold} position={[0, h * mult + 0.006, 0]} scale={[0.102, 0.012, 0.102]} />
        </group>
      ))}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const zm = useZeroMats();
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

      {/* Local warm accent light during blue-night MOOD beat so sign + faces stay ultra crisp */}
      {s.name === 'miss' && (
        <pointLight position={[22.4, 2.35, 6.2]} intensity={14} distance={7.5} decay={1.5} color="#ffd08a" />
      )}

      {/* HOOK: Tight hero shot outside FIRST NATIONAL BANK */}
      {s.name === 'hook' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.4, 0.62, 5.42]} s={0.9 + 0.1 * st.phonePop} ry={0.08} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.34} h={0.96} yCenter={1.82} mat={zm.hook} postH={1.76} />
        </group>
      )}

      {/* BAIT: $100 phone / $0 down today */}
      {s.name === 'bait' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.4, 0.62, 5.42]} s={1.0} ry={-0.08} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.34} h={0.96} yCenter={1.82} mat={zm.bait} postH={1.76} />
        </group>
      )}

      {/* CLOCK: Flipping calendar 1 -> 11 paid on time */}
      {s.name === 'clock' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.4, 0.62, 5.42]} s={0.95} />
          <SignBoard
            zm={zm}
            p={[22.4, 0, 4.92]}
            w={1.32}
            h={0.98}
            yCenter={1.8}
            mat={zm.cals[Math.min(10, Math.max(0, st.calMonth - 1))]}
            postH={1.74}
          />
        </group>
      )}

      {/* MISS: Month 12 — ONE DAY LATE under blue-night MOOD */}
      {s.name === 'miss' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.4, 0.62, 5.42]} s={1.0} ry={0.14} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.36} h={0.98} yCenter={1.82} mat={zm.late} postH={1.76} />
        </group>
      )}

      {/* CLAUSE: Inside workshop room under real practical spotlight */}
      {s.name === 'clause' && (
        <group>
          <SignBoard zm={zm} p={[11.48, 0, -1.32]} w={1.26} h={0.98} yCenter={1.7} mat={zm.clause} postH={1.65} />
        </group>
      )}

      {/* SHOCK: Retroactive 29% APR bill unrolling inside workshop room */}
      {s.name === 'shock' && (
        <group>
          <mesh geometry={boxG} material={zm.slotDark} position={[11.48, 2.26, -1.26]} scale={[1.08, 0.08, 0.14]} castShadow />
          <SignBoard
            zm={zm}
            p={[11.48, 0, -1.26]}
            w={0.98}
            h={1.32 * Math.max(0.24, st.billK)}
            yCenter={2.22 - 0.66 * Math.max(0.24, st.billK)}
            mat={zm.bill}
            postH={2.16}
          />
        </group>
      )}

      {/* MATH: Bank exterior payoff $100 -> $129 */}
      {s.name === 'math' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.4, 0.62, 5.42]} s={1.0} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.36} h={0.98} yCenter={1.82} mat={zm.math} postH={1.76} />
        </group>
      )}

      {/* TRAP: Rising gold coin stacks as banker smiles */}
      {s.name === 'trap' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <CoinStacks zm={zm} p={[22.4, 0.62, 5.42]} k={st.coinK} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.32} h={0.96} yCenter={1.82} mat={zm.hook} postH={1.76} />
        </group>
      )}

      {/* LOOP: Golden-hour callback with binary YES / NO comment board */}
      {s.name === 'loop' && (
        <group>
          <DisplayTable zm={zm} p={[22.4, 0, 5.42]} />
          <PhoneProp zm={zm} p={[22.18, 0.62, 5.42]} s={0.92} ry={0.12} />
          <CoinStacks zm={zm} p={[22.64, 0.62, 5.42]} k={0.8} />
          <SignBoard zm={zm} p={[22.4, 0, 4.92]} w={1.36} h={0.98} yCenter={1.82} mat={zm.loop} postH={1.76} />
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
