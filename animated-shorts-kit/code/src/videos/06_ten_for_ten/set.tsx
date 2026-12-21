// Set composition & high-contrast grocery pricing props for 06_ten_for_ten (zero engine edits).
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
  bed: '06_ten_for_ten_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 18);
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

const usePromoMats = () =>
  useMemo(() => {
    const tenForTenTex = makeCanvasTex(640, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 26;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#c81f1f';
      g.fillRect(36, 36, w - 72, 86);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#fff9d6';
      g.font = 'bold 56px Arial, sans-serif';
      g.fillText('MEGA SALE!', w / 2, 81);
      g.fillStyle = '#181414';
      g.font = '900 128px Arial, sans-serif';
      g.fillText('10 FOR', w / 2, 224);
      g.fillStyle = '#c81f1f';
      g.font = '900 172px Arial, sans-serif';
      g.fillText('$10', w / 2, 372);
    });

    const oneEachTex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#f6f8f5';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#156a43';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = '#156a43';
      g.fillRect(34, 34, w - 68, 84);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = 'bold 46px Arial, sans-serif';
      g.fillText('REAL PRICE', w / 2, 78);
      g.fillStyle = '#156a43';
      g.font = '900 156px Arial, sans-serif';
      g.fillText('$1.00', w / 2, 240);
      g.fillStyle = '#1e1c1a';
      g.font = '900 84px Arial, sans-serif';
      g.fillText('EACH', w / 2, 378);
    });

    const limitTenTex = makeCanvasTex(640, 460, (g, w, h) => {
      g.fillStyle = '#c81f1f';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 24;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 112px Arial, sans-serif';
      g.fillText('LIMIT', w / 2, 132);
      g.fillStyle = '#ffffff';
      g.font = '900 184px Arial, sans-serif';
      g.fillText('10', w / 2, 294);
      g.fillStyle = '#ffe033';
      g.font = 'bold 40px Arial, sans-serif';
      g.fillText('PER CUSTOMER', w / 2, 404);
    });

    const price499Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#ffe033';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#181414';
      g.font = 'bold 44px Arial, sans-serif';
      g.fillText('FEELS LIKE $4', w / 2, 74);
      // Red highlight ring around the left digit "4"
      g.strokeStyle = '#c81f1f';
      g.lineWidth = 14;
      g.beginPath();
      g.arc(178, 258, 92, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#c81f1f';
      g.font = '900 180px Arial, sans-serif';
      g.fillText('$4', 152, 266);
      g.fillStyle = '#241d1d';
      g.font = '900 92px Arial, sans-serif';
      g.fillText('.99', 362, 224);
      g.fillStyle = '#c81f1f';
      g.font = 'bold 42px Arial, sans-serif';
      g.fillText('ONLY -1¢ OFF!', w / 2, 412);
    });

    const price500Tex = makeCanvasTex(512, 480, (g, w, h) => {
      g.fillStyle = '#ecebe6';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#363a42';
      g.lineWidth = 22;
      g.strokeRect(14, 14, w - 28, h - 28);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#363a42';
      g.font = 'bold 44px Arial, sans-serif';
      g.fillText('SAME COST', w / 2, 74);
      g.fillStyle = '#181b20';
      g.font = '900 148px Arial, sans-serif';
      g.fillText('$5.00', w / 2, 262);
      g.fillStyle = '#363a42';
      g.font = 'bold 42px Arial, sans-serif';
      g.fillText('+$0.01 MORE', w / 2, 412);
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
      g.fillText('GROCERY RECEIPT', w / 2, 62);
      g.strokeStyle = '#333033';
      g.setLineDash([12, 10]);
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(36, 102);
      g.lineTo(w - 36, 102);
      g.stroke();
      g.setLineDash([]);
      g.textAlign = 'left';
      g.font = 'bold 36px monospace';
      const rows = [
        ['4x SOUP', '$4.00'],
        ['6x EXTRA', '$6.00'],
        ['CHIPS', '$4.99'],
        ['CEREAL', '$5.99'],
        ['COOKIES', '$4.99'],
        ['SODA PK', '$6.99'],
        ['CANDY', '$5.04'],
      ];
      rows.forEach(([k, v], i) => {
        const y = 152 + i * 60;
        g.fillStyle = i === 0 ? '#0d5432' : '#141214';
        g.fillText(k, 38, y);
        g.textAlign = 'right';
        g.fillText(v, w - 38, y);
        g.textAlign = 'left';
      });
      g.strokeStyle = '#111011';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(36, 578);
      g.lineTo(w - 36, 578);
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#b91c1c';
      g.font = '900 46px Arial, sans-serif';
      g.fillText('TOTAL PAID', w / 2, 634);
      g.font = '900 100px Arial, sans-serif';
      g.fillText('$38.00', w / 2, 718);
    });

    const saleCoverTex = makeCanvasTex(512, 640, (g, w, h) => {
      g.fillStyle = '#156a43';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ffe033';
      g.lineWidth = 22;
      g.strokeRect(18, 18, w - 36, h - 36);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffe033';
      g.font = '900 108px Arial, sans-serif';
      g.fillText('SALE', w / 2, 200);
      g.fillStyle = '#ffffff';
      g.font = '900 120px Arial, sans-serif';
      g.fillText('$1.00', w / 2, 360);
      g.fillStyle = '#ffe033';
      g.font = 'bold 54px Arial, sans-serif';
      g.fillText('TODAY', w / 2, 488);
    });

    const canTex = makeCanvasTex(256, 128, (g, w, h) => {
      g.fillStyle = '#c8241e';
      g.fillRect(0, 0, w, h / 2);
      g.fillStyle = '#faf5e8';
      g.fillRect(0, h / 2, w, h / 2);
      g.fillStyle = '#e8b93a';
      g.fillRect(0, h / 2 - 5, w, 10);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.font = 'bold 34px Arial, sans-serif';
      g.fillText('SOUP', w / 2, h * 0.25);
      g.fillStyle = '#c8241e';
      g.font = '900 32px Arial, sans-serif';
      g.fillText('$1', w / 2, h * 0.78);
    });

    return {
      wood: lookToon({color: '#9c6638'}),
      woodDark: lookToon({color: '#5c381c'}),
      steel: lookToon({color: '#2c2f38'}),
      tin: lookToon({color: '#d4dae2'}),
      canBody: canTex ? lookToon({map: canTex}) : lookToon({color: '#c8241e'}),
      tenForTen: tenForTenTex ? lookToon({map: tenForTenTex}) : lookToon({color: '#ffe033'}),
      oneEach: oneEachTex ? lookToon({map: oneEachTex}) : lookToon({color: '#156a43'}),
      limitTen: limitTenTex ? lookToon({map: limitTenTex}) : lookToon({color: '#c81f1f'}),
      price499: price499Tex ? lookToon({map: price499Tex}) : lookToon({color: '#ffe033'}),
      price500: price500Tex ? lookToon({map: price500Tex}) : lookToon({color: '#ecebe6'}),
      receipt: receiptTex ? lookToon({map: receiptTex}) : lookToon({color: '#faf8f2'}),
      saleCover: saleCoverTex ? lookToon({map: saleCoverTex}) : lookToon({color: '#156a43'}),
      slotDark: lookToon({color: '#221e20'}),
    };
  }, []);

type PM = ReturnType<typeof usePromoMats>;

const SoupCan: React.FC<{pm: PM; p: V3; sc?: number}> = ({pm, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <mesh geometry={cylG} material={pm.canBody} position={[0, 0.09, 0]} scale={[0.068, 0.175, 0.068]} castShadow />
    <mesh geometry={cylG} material={pm.tin} position={[0, 0.179, 0]} scale={[0.071, 0.01, 0.071]} />
    <mesh geometry={cylG} material={pm.tin} position={[0, 0.005, 0]} scale={[0.071, 0.01, 0.071]} />
  </group>
);

const CanPyramid: React.FC<{pm: PM; p: V3; count: number; sc?: number}> = ({pm, p, count, sc = 1}) => {
  if (count <= 1) {
    return (
      <group position={p} scale={sc}>
        <SoupCan pm={pm} p={[0.42, 0, 0.02]} sc={1.2} />
      </group>
    );
  }
  const rows: [number, number][] = [
    [-0.24, 0],
    [-0.08, 0],
    [0.08, 0],
    [0.24, 0],
    [-0.16, 0.185],
    [0.0, 0.185],
    [0.16, 0.185],
    [-0.08, 0.37],
    [0.08, 0.37],
    [0.0, 0.555],
  ];
  return (
    <group position={p} scale={sc}>
      {rows.map(([x, y], i) => (
        <SoupCan key={i} pm={pm} p={[x, y, 0]} sc={1.0} />
      ))}
    </group>
  );
};

const DisplayTable: React.FC<{pm: PM; p: V3; w?: number; d?: number; h?: number}> = ({pm, p, w = 1.18, d = 0.54, h = 0.8}) => {
  const legH = h - 0.06;
  return (
    <group position={p}>
      {[
        [-w / 2 + 0.07, -d / 2 + 0.07],
        [w / 2 - 0.07, -d / 2 + 0.07],
        [-w / 2 + 0.07, d / 2 - 0.07],
        [w / 2 - 0.07, d / 2 - 0.07],
      ].map(([lx, lz], i) => (
        <mesh key={i} geometry={boxG} material={pm.woodDark} position={[lx, legH / 2, lz]} scale={[0.07, legH, 0.07]} castShadow />
      ))}
      <mesh geometry={boxG} material={pm.wood} position={[0, h - 0.03, 0]} scale={[w, 0.06, d]} castShadow receiveShadow />
      <mesh geometry={boxG} material={pm.woodDark} position={[0, h * 0.3, 0]} scale={[w - 0.14, 0.035, d - 0.14]} />
    </group>
  );
};

// Sign board with post tucked cleanly behind the board so InkPass never cuts across lettering.
const SignBoard: React.FC<{
  pm: PM;
  p: V3;
  w: number;
  h: number;
  yCenter: number;
  mat: THREE.Material;
  ry?: number;
  postH?: number;
}> = ({pm, p, w, h, yCenter, mat, ry = 0, postH}) => {
  const ph = postH ?? yCenter;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={boxG} material={pm.steel} position={[0, 0.025, -0.07]} scale={[0.38, 0.05, 0.28]} castShadow />
      <mesh geometry={boxG} material={pm.steel} position={[0, ph / 2, -0.07]} scale={[0.055, ph, 0.055]} castShadow />
      <mesh geometry={boxG} material={pm.steel} position={[0, yCenter, -0.02]} scale={[w + 0.06, h + 0.06, 0.04]} castShadow />
      <mesh geometry={planeG} material={mat} position={[0, yCenter, 0.008]} scale={[w, h, 1]} />
    </group>
  );
};

// Modern storefront placard covering the engine's default 1937 OKLAHOMA CITY board.
const SaleCoverPlacard: React.FC<{pm: PM}> = ({pm}) => (
  <group position={[2.62, 0, 5.22]} rotation={[0, -0.18, 0]}>
    <mesh geometry={boxG} material={pm.woodDark} position={[0, 0.54, -0.04]} scale={[0.8, 1.08, 0.08]} castShadow />
    <mesh geometry={planeG} material={pm.saleCover} position={[0, 0.56, 0.008]} scale={[0.74, 0.96, 1]} />
  </group>
);

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const pm = usePromoMats();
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
      {st.carts.map((c, i) => (
        <Cart key={i} m={d} c={c} f={f} />
      ))}

      {/* Cover default 1937 placard on all exterior shots */}
      {(s.name === 'hook' || s.name === 'fake' || s.name === 'receipt' || s.name === 'loop') && (
        <SaleCoverPlacard pm={pm} />
      )}

      {/* HOOK & LOOP: Giant yellow 10 FOR $10 sign + compact 10-can pyramid with clean gap below $10 */}
      {(s.name === 'hook' || s.name === 'loop') && (
        <group>
          <DisplayTable pm={pm} p={[0, 0, 5.42]} w={1.06} d={0.46} h={0.62} />
          <CanPyramid pm={pm} p={[0, 0.62, 5.42]} count={10} sc={0.82} />
          <SignBoard pm={pm} p={[0, 0, 4.94]} w={1.32} h={0.92} yCenter={1.8} mat={pm.tenForTen} postH={1.74} />
        </group>
      )}

      {/* FAKE: Side-by-side 10 FOR $10 vs $1.00 EACH with 1 clearly visible soup can */}
      {s.name === 'fake' && (
        <group>
          <DisplayTable pm={pm} p={[0, 0, 5.36]} w={1.24} d={0.5} h={0.68} />
          <CanPyramid pm={pm} p={[0, 0.68, 5.36]} count={1} sc={1.05} />
          <SignBoard pm={pm} p={[-0.58, 0, 4.94]} w={1.02} h={0.78} yCenter={1.84} mat={pm.tenForTen} postH={1.78} />
          <SignBoard pm={pm} p={[0.58, 0, 4.94]} w={0.94} h={0.84} yCenter={1.84} mat={pm.oneEach} postH={1.78} />
        </group>
      )}

      {/* ANCHOR: Inside grocery aisle with giant red LIMIT 10 placard */}
      {s.name === 'anchor' && (
        <group>
          <SignBoard pm={pm} p={[0.0, 0, -1.82]} w={1.26} h={0.92} yCenter={1.72} mat={pm.limitTen} postH={1.66} />
        </group>
      )}

      {/* LEFTDIGIT: Inside grocery aisle with $4.99 vs $5.00 cleanly above character hats */}
      {s.name === 'leftdigit' && (
        <group>
          <SignBoard
            pm={pm}
            p={[-0.48, 0, -1.82]}
            w={0.88}
            h={0.84}
            yCenter={1.88 + st.highlightLeft * 0.06}
            mat={pm.price499}
            postH={1.82}
          />
          <SignBoard pm={pm} p={[0.48, 0, -1.82]} w={0.84} h={0.8} yCenter={1.84} mat={pm.price500} postH={1.78} />
        </group>
      )}

      {/* RECEIPT: Unobstructed tall white $4.00 -> $38.00 printed receipt banner below the awning */}
      {s.name === 'receipt' && (
        <group>
          <mesh geometry={boxG} material={pm.slotDark} position={[0.16, 2.22, 4.98]} scale={[1.08, 0.08, 0.14]} castShadow />
          <SignBoard
            pm={pm}
            p={[0.16, 0, 5.0]}
            w={0.98}
            h={1.42 * Math.max(0.25, st.receiptK)}
            yCenter={2.2 - 0.71 * Math.max(0.25, st.receiptK)}
            mat={pm.receipt}
            postH={2.16}
          />
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
