// Set composition & high-contrast TV-readable delivery-trap props for 07_free_delivery (zero engine edits).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, Cart, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt, type V3} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '07_free_delivery_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const planeG = new THREE.PlaneGeometry(1, 1);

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

const useDeliveryMats = () =>
  useMemo(() => {
    const hookTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 26;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#156a43';
      g.fillRect(38, 38, w - 76, 96);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = '900 58px Arial, sans-serif';
      g.fillText('FREE DELIVERY', w / 2, 88);
      g.fillStyle = '#181414';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('ROBBED', w / 2, 232);
      g.fillStyle = '#c81f1f';
      g.font = '900 124px Arial, sans-serif';
      g.fillText('YOU → $16', w / 2, 376);
    });

    const mathTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#f8faf8';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#156a43';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#156a43';
      g.fillRect(34, 34, w - 68, 78);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('NORMAL CHECKOUT', w / 2, 74);
      g.textAlign = 'left';
      g.fillStyle = '#1b1b1d';
      g.font = '900 66px Arial, sans-serif';
      g.fillText('ORDER', 62, 188);
      g.fillText('DELIVERY', 62, 274);
      g.textAlign = 'right';
      g.fillText('$10', w - 62, 188);
      g.fillText('+$3', w - 62, 274);
      g.strokeStyle = '#1b1b1d';
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(56, 326);
      g.lineTo(w - 56, 326);
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#156a43';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('TOTAL: $13', w / 2, 404);
    });

    const trapBarTex = makeCanvasTex(640, 460, (g, w, h) => {
      g.fillStyle = '#1a1b24';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 58px Arial, sans-serif';
      g.fillText('SPEND $15 FOR', w / 2, 88);
      g.fillStyle = '#4ade80';
      g.font = '900 72px Arial, sans-serif';
      g.fillText('FREE DELIVERY', w / 2, 166);
      // Progress bar track
      g.fillStyle = '#333646';
      g.fillRect(58, 232, w - 116, 74);
      // Filled 10/15
      g.fillStyle = '#ef4444';
      g.fillRect(58, 232, (w - 116) * 0.667, 74);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 6;
      g.strokeRect(58, 232, w - 116, 74);
      g.fillStyle = '#ffffff';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('$10 / $15', w / 2, 270);
      g.fillStyle = '#ff6b6b';
      g.font = '900 58px Arial, sans-serif';
      g.fillText('ADD $5 MORE!', w / 2, 384);
    });

    const saveThreeTex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#156a43';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 56px Arial, sans-serif';
      g.fillText('YOU THINK:', w / 2, 108);
      g.fillStyle = '#ffffff';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('SAVE', w / 2, 240);
      g.fillStyle = '#4ade80';
      g.font = '900 144px Arial, sans-serif';
      g.fillText('$3', w / 2, 376);
    });

    const addSnackTex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#c81f1f';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('SO YOU ADD:', w / 2, 104);
      g.fillStyle = '#181414';
      g.font = '900 84px Arial, sans-serif';
      g.fillText('SNACK', w / 2, 224);
      g.fillStyle = '#c81f1f';
      g.font = '900 142px Arial, sans-serif';
      g.fillText('+$6', w / 2, 368);
    });

    const receiptTex = makeCanvasTex(480, 780, (g, w, h) => {
      g.fillStyle = '#faf8f2';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#232022';
      g.lineWidth = 10;
      g.strokeRect(8, 8, w - 16, h - 16);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#0f0e10';
      g.font = 'bold 42px monospace';
      g.fillText('DELIVERY APP', w / 2, 62);
      g.strokeStyle = '#333033';
      g.setLineDash([12, 10]);
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(36, 102);
      g.lineTo(w - 36, 102);
      g.stroke();
      g.setLineDash([]);
      g.textAlign = 'left';
      g.font = 'bold 38px monospace';
      const rows = [
        ['ORDER', '$10.00'],
        ['EXTRA SNACK', '$6.00'],
        ['DELIVERY', '$0.00'],
        ['SAVED?', 'NO!'],
      ];
      rows.forEach(([k, v], i) => {
        const y = 168 + i * 68;
        g.fillStyle = i === 1 ? '#b91c1c' : i === 2 ? '#156a43' : '#141214';
        g.fillText(k, 38, y);
        g.textAlign = 'right';
        g.fillText(v, w - 38, y);
        g.textAlign = 'left';
      });
      // Crossed out $13.00
      g.textAlign = 'center';
      g.fillStyle = '#5f6368';
      g.font = 'bold 48px Arial, sans-serif';
      g.fillText('WAS $13.00', w / 2, 466);
      g.strokeStyle = '#b91c1c';
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(100, 480);
      g.lineTo(w - 100, 452);
      g.stroke();
      g.strokeStyle = '#111011';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(36, 520);
      g.lineTo(w - 36, 520);
      g.stroke();
      g.fillStyle = '#b91c1c';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('NOW YOU PAY', w / 2, 578);
      g.font = '900 108px Arial, sans-serif';
      g.fillText('$16.00', w / 2, 668);
      g.font = '900 44px Arial, sans-serif';
      g.fillText('+$3 LOST!', w / 2, 738);
    });

    const lostFeeTex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#ecebe6';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#555b66';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#363a42';
      g.font = '900 50px Arial, sans-serif';
      g.fillText('SHOP "LOST"', w / 2, 114);
      g.fillStyle = '#24272d';
      g.font = '900 144px Arial, sans-serif';
      g.fillText('-$3', w / 2, 268);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 18;
      g.beginPath();
      g.moveTo(86, 336);
      g.lineTo(w - 86, 198);
      g.stroke();
      g.fillStyle = '#c81f1f';
      g.font = '900 48px Arial, sans-serif';
      g.fillText('MYTH!', w / 2, 404);
    });

    const profitTex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#156a43';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('SHOP MADE', w / 2, 110);
      g.fillStyle = '#ffffff';
      g.font = '900 156px Arial, sans-serif';
      g.fillText('+$6', w / 2, 268);
      g.fillStyle = '#4ade80';
      g.font = '900 54px Arial, sans-serif';
      g.fillText('EXTRA!', w / 2, 402);
    });

    const item14Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#181414';
      g.font = '900 50px Arial, sans-serif';
      g.fillText('POPULAR ITEM', w / 2, 92);
      g.fillStyle = '#c81f1f';
      g.font = '900 144px Arial, sans-serif';
      g.fillText('$14', w / 2, 248);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 14;
      g.beginPath();
      g.arc(w / 2, 248, 128, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#c81f1f';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('$1 SHORT!', w / 2, 412);
    });

    const limit15Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#1a1b24';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#4ade80';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#4ade80';
      g.font = '900 48px Arial, sans-serif';
      g.fillText('FREE LIMIT', w / 2, 98);
      g.fillStyle = '#ffffff';
      g.font = '900 144px Arial, sans-serif';
      g.fillText('$15', w / 2, 256);
      g.fillStyle = '#ffe033';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('ON PURPOSE', w / 2, 408);
    });

    const pileTex = makeCanvasTex(640, 460, (g, w, h) => {
      g.fillStyle = '#c81f1f';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 54px Arial, sans-serif';
      g.fillText('"YOU SAVED $3!"', w / 2, 108);
      g.fillStyle = '#ffffff';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('BAG: $28', w / 2, 252);
      g.fillStyle = '#ffe033';
      g.font = '900 48px Arial, sans-serif';
      g.fillText('STILL FEEL SMART?', w / 2, 386);
    });

    const compare13Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#156a43';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffffff';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('PAY $3 FEE', w / 2, 108);
      g.fillStyle = '#ffffff';
      g.font = '900 156px Arial, sans-serif';
      g.fillText('$13', w / 2, 268);
      g.fillStyle = '#4ade80';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('CHEAPER!', w / 2, 404);
    });

    const compare16Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#c81f1f';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 50px Arial, sans-serif';
      g.fillText('"FREE" DEAL', w / 2, 108);
      g.fillStyle = '#ffffff';
      g.font = '900 156px Arial, sans-serif';
      g.fillText('$16', w / 2, 268);
      g.fillStyle = '#ffe033';
      g.font = '900 52px Arial, sans-serif';
      g.fillText('ROBBED!', w / 2, 404);
    });

    const saleCoverTex = makeCanvasTex(512, 640, (g, w, h) => {
      g.fillStyle = '#1a1b24';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 22;
      g.strokeRect(18, 18, w - 36, h - 36);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 84px Arial, sans-serif';
      g.fillText('FREE', w / 2, 200);
      g.fillStyle = '#4ade80';
      g.font = '900 72px Arial, sans-serif';
      g.fillText('DELIVERY?', w / 2, 340);
      g.fillStyle = '#ef4444';
      g.font = '900 66px Arial, sans-serif';
      g.fillText('CHECK MATH', w / 2, 480);
    });

    const bagTex = makeCanvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#d4a36a';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#785028';
      g.lineWidth = 10;
      g.strokeRect(6, 6, w - 12, h - 12);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#1f1b16';
      g.font = '900 44px Arial, sans-serif';
      g.fillText('ORDER', w / 2, 108);
      g.fillStyle = '#c81f1f';
      g.font = '900 56px Arial, sans-serif';
      g.fillText('$10', w / 2, 174);
    });

    return {
      wood: lookToon({color: '#9c6638'}),
      woodDark: lookToon({color: '#5c381c'}),
      steel: lookToon({color: '#2c2f38'}),
      bag: bagTex ? lookToon({map: bagTex}) : lookToon({color: '#d4a36a'}),
      snackBox: lookToon({color: '#e5484d'}),
      hook: hookTex ? lookToon({map: hookTex}) : lookToon({color: '#ffe033'}),
      math: mathTex ? lookToon({map: mathTex}) : lookToon({color: '#f8faf8'}),
      trapBar: trapBarTex ? lookToon({map: trapBarTex}) : lookToon({color: '#1a1b24'}),
      saveThree: saveThreeTex ? lookToon({map: saveThreeTex}) : lookToon({color: '#156a43'}),
      addSnack: addSnackTex ? lookToon({map: addSnackTex}) : lookToon({color: '#ffe033'}),
      receipt: receiptTex ? lookToon({map: receiptTex}) : lookToon({color: '#faf8f2'}),
      lostFee: lostFeeTex ? lookToon({map: lostFeeTex}) : lookToon({color: '#ecebe6'}),
      profit: profitTex ? lookToon({map: profitTex}) : lookToon({color: '#156a43'}),
      item14: item14Tex ? lookToon({map: item14Tex}) : lookToon({color: '#ffe033'}),
      limit15: limit15Tex ? lookToon({map: limit15Tex}) : lookToon({color: '#1a1b24'}),
      pile: pileTex ? lookToon({map: pileTex}) : lookToon({color: '#c81f1f'}),
      compare13: compare13Tex ? lookToon({map: compare13Tex}) : lookToon({color: '#156a43'}),
      compare16: compare16Tex ? lookToon({map: compare16Tex}) : lookToon({color: '#c81f1f'}),
      saleCover: saleCoverTex ? lookToon({map: saleCoverTex}) : lookToon({color: '#1a1b24'}),
      slotDark: lookToon({color: '#221e20'}),
    };
  }, []);

type DM = ReturnType<typeof useDeliveryMats>;

const DisplayTable: React.FC<{dm: DM; p: V3; w?: number; d?: number; h?: number}> = ({dm, p, w = 1.12, d = 0.5, h = 0.66}) => {
  const legH = h - 0.06;
  return (
    <group position={p}>
      {[
        [-w / 2 + 0.07, -d / 2 + 0.07],
        [w / 2 - 0.07, -d / 2 + 0.07],
        [-w / 2 + 0.07, d / 2 - 0.07],
        [w / 2 - 0.07, d / 2 - 0.07],
      ].map(([lx, lz], i) => (
        <mesh key={i} geometry={boxG} material={dm.woodDark} position={[lx, legH / 2, lz]} scale={[0.07, legH, 0.07]} castShadow />
      ))}
      <mesh geometry={boxG} material={dm.wood} position={[0, h - 0.03, 0]} scale={[w, 0.06, d]} castShadow receiveShadow />
      <mesh geometry={boxG} material={dm.woodDark} position={[0, h * 0.3, 0]} scale={[w - 0.14, 0.035, d - 0.14]} />
    </group>
  );
};

// Sign board with post tucked cleanly behind the board so InkPass never cuts across lettering.
const SignBoard: React.FC<{
  dm: DM;
  p: V3;
  w: number;
  h: number;
  yCenter: number;
  mat: THREE.Material;
  ry?: number;
  postH?: number;
}> = ({dm, p, w, h, yCenter, mat, ry = 0, postH}) => {
  const ph = postH ?? yCenter;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={boxG} material={dm.steel} position={[0, 0.025, -0.07]} scale={[0.38, 0.05, 0.28]} castShadow />
      <mesh geometry={boxG} material={dm.steel} position={[0, ph / 2, -0.07]} scale={[0.055, ph, 0.055]} castShadow />
      <mesh geometry={boxG} material={dm.steel} position={[0, yCenter, -0.02]} scale={[w + 0.06, h + 0.06, 0.04]} castShadow />
      <mesh geometry={planeG} material={mat} position={[0, yCenter, 0.008]} scale={[w, h, 1]} />
    </group>
  );
};

// Modern storefront placard covering the engine's default 1937 OKLAHOMA CITY board.
const CoverPlacard: React.FC<{dm: DM}> = ({dm}) => (
  <group position={[2.62, 0, 5.22]} rotation={[0, -0.18, 0]}>
    <mesh geometry={boxG} material={dm.woodDark} position={[0, 0.54, -0.04]} scale={[0.8, 1.08, 0.08]} castShadow />
    <mesh geometry={planeG} material={dm.saleCover} position={[0, 0.56, 0.008]} scale={[0.74, 0.96, 1]} />
  </group>
);

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const dm = useDeliveryMats();
  const s = shotAt(f);
  const exterior = s.name === 'hook' || s.name === 'math' || s.name === 'snack' || s.name === 'profit' || s.name === 'loop';

  return (
    <>
      <Set m={d} f={f} />
      <Extras m={d} f={f} x={st.extra} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      {st.carts.map((c, i) => (
        <Cart key={i} m={d} c={c} f={f} />
      ))}

      {exterior && <CoverPlacard dm={dm} />}

      {/* HOOK: Giant FREE DELIVERY ROBBED YOU board + delivery bag & snack box on table */}
      {s.name === 'hook' && (
        <group>
          <DisplayTable dm={dm} p={[0, 0, 5.42]} w={1.06} d={0.46} h={0.62} />
          <mesh geometry={boxG} material={dm.bag} position={[-0.18, 0.84, 5.42]} scale={[0.34, 0.42, 0.24]} castShadow />
          <mesh geometry={boxG} material={dm.snackBox} position={[0.24, 0.77, 5.44]} scale={[0.26, 0.28, 0.22]} castShadow />
          <SignBoard dm={dm} p={[0, 0, 4.94]} w={1.34} h={0.94} yCenter={1.82} mat={dm.hook} postH={1.76} />
        </group>
      )}

      {/* MATH: ORDER $10 + DELIVERY $3 = $13 */}
      {s.name === 'math' && (
        <group>
          <DisplayTable dm={dm} p={[0, 0, 5.42]} w={1.06} d={0.46} h={0.62} />
          <mesh geometry={boxG} material={dm.bag} position={[0, 0.84, 5.42]} scale={[0.36, 0.44, 0.26]} castShadow />
          <SignBoard dm={dm} p={[0, 0, 4.94]} w={1.34} h={0.94} yCenter={1.82} mat={dm.math} postH={1.76} />
        </group>
      )}

      {/* TRAP: Inside aisle progress bar SPEND $15 -> FREE DELIVERY ($10 / $15) */}
      {s.name === 'trap' && (
        <group>
          <SignBoard dm={dm} p={[0, 0, -1.82]} w={1.3} h={0.92} yCenter={1.76} mat={dm.trapBar} postH={1.7} />
        </group>
      )}

      {/* TEMPT: YOU THINK SAVE $3 vs SO YOU ADD SNACK +$6 */}
      {s.name === 'tempt' && (
        <group>
          <SignBoard dm={dm} p={[-0.48, 0, -1.82]} w={0.86} h={0.82} yCenter={1.84} mat={dm.saveThree} postH={1.78} />
          <SignBoard dm={dm} p={[0.48, 0, -1.82]} w={0.86} h={0.82} yCenter={1.84} mat={dm.addSnack} postH={1.78} />
        </group>
      )}

      {/* SNACK: Tall white receipt unrolling from $13 WAS -> $16 NOW YOU PAY (+$3 LOST) */}
      {s.name === 'snack' && (
        <group>
          <mesh geometry={boxG} material={dm.slotDark} position={[0.16, 2.22, 4.98]} scale={[1.08, 0.08, 0.14]} castShadow />
          <SignBoard
            dm={dm}
            p={[0.16, 0, 5.0]}
            w={0.98}
            h={1.42 * Math.max(0.25, st.receiptK)}
            yCenter={2.2 - 0.71 * Math.max(0.25, st.receiptK)}
            mat={dm.receipt}
            postH={2.16}
          />
        </group>
      )}

      {/* PROFIT: SHOP LOST -$3 (crossed out) vs SHOP MADE +$6 EXTRA */}
      {s.name === 'profit' && (
        <group>
          <DisplayTable dm={dm} p={[0, 0, 5.42]} w={1.06} d={0.46} h={0.62} />
          <mesh geometry={boxG} material={dm.snackBox} position={[0, 0.8, 5.42]} scale={[0.32, 0.34, 0.24]} castShadow />
          <SignBoard dm={dm} p={[-0.56, 0, 4.94]} w={0.94} h={0.86} yCenter={1.84} mat={dm.lostFee} postH={1.78} />
          <SignBoard dm={dm} p={[0.56, 0, 4.94]} w={0.96} h={0.88} yCenter={1.84} mat={dm.profit} postH={1.78} />
        </group>
      )}

      {/* GAP: $14.00 item beside $15.00 threshold highlighting the $1.00 SHORT gap */}
      {s.name === 'gap' && (
        <group>
          <SignBoard
            dm={dm}
            p={[-0.48, 0, -1.82]}
            w={0.88}
            h={0.84}
            yCenter={1.86 + st.gapPulse * 0.05}
            mat={dm.item14}
            postH={1.8}
          />
          <SignBoard dm={dm} p={[0.48, 0, -1.82]} w={0.86} h={0.82} yCenter={1.84} mat={dm.limit15} postH={1.78} />
        </group>
      )}

      {/* PILE: Overflowing bag warning sign */}
      {s.name === 'pile' && (
        <group>
          <SignBoard dm={dm} p={[0, 0, -1.82]} w={1.32} h={0.92} yCenter={1.78} mat={dm.pile} postH={1.72} />
        </group>
      )}

      {/* LOOP: Golden-hour final comparison $13 vs $16 echoing Frame 1 */}
      {s.name === 'loop' && (
        <group>
          <DisplayTable dm={dm} p={[0, 0, 5.42]} w={1.06} d={0.46} h={0.62} />
          <mesh geometry={boxG} material={dm.bag} position={[-0.18, 0.84, 5.42]} scale={[0.34, 0.42, 0.24]} castShadow />
          <mesh geometry={boxG} material={dm.snackBox} position={[0.24, 0.77, 5.44]} scale={[0.26, 0.28, 0.22]} castShadow />
          <SignBoard dm={dm} p={[-0.5, 0, 4.94]} w={0.9} h={0.86} yCenter={1.82} mat={dm.compare13} postH={1.76} />
          <SignBoard dm={dm} p={[0.5, 0, 4.94]} w={0.9} h={0.86} yCenter={1.82} mat={dm.compare16} postH={1.76} />
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
