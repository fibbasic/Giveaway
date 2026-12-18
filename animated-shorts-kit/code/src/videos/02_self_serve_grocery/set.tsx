// Set composition for 02_self_serve_grocery using exact v2 kit components (Set, Extras, Town, StreetClock, Car).
import React from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '02_self_serve_grocery_bed.mp3',
};

export const useSetData = () => useMats();

const boxG = new THREE.BoxGeometry(1, 1, 1);
const cylG = new THREE.CylinderGeometry(1, 1, 1, 16);
const gateBrass = lookToon({color: '#d8a040', emissive: '#3a2a10'}, 1.2);
const gateIron = lookToon({color: '#2e2a33'});

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Set m={d} f={f} />
    <Extras m={d} f={f} x={st.extra} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => (
      <Car key={i} c={c} />
    ))}
    {/* Self-service brass entrance turnstile bar inside front entrance */}
    {st.turnstile && (
      <group position={[0.68, 0, 2.7]}>
        <mesh geometry={cylG} material={gateIron} position={[0, 0.48, 0]} scale={[0.045, 0.96, 0.045]} castShadow />
        <mesh geometry={cylG} material={gateBrass} position={[0, 0.98, 0]} scale={[0.065, 0.06, 0.065]} />
        <group rotation={[0, st.turnstileOpen * 1.15, 0]}>
          <mesh geometry={boxG} material={gateBrass} position={[-0.36, 0.86, 0]} scale={[0.72, 0.035, 0.035]} castShadow />
          <mesh geometry={boxG} material={gateBrass} position={[-0.36, 0.56, 0]} scale={[0.72, 0.035, 0.035]} castShadow />
        </group>
      </group>
    )}
  </>
);

export const SetAfter: React.FC<P> = () => null;
