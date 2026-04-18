"use client";

import * as THREE from "three";
import { Frame } from "./Frame";
import { PHOTOS } from "./photos";
import { ThankYouWall } from "./ThankYouWall";

export const CORRIDOR = {
  length: 92,
  width: 8,
  height: 5,
  startZ: 4,
  endZ: -88,
};

export const LAYOUT = {
  perSide: 10,
  spacing: 8,
  firstZ: -4,
  leftX: -CORRIDOR.width / 2 + 0.1,
  rightX: CORRIDOR.width / 2 - 0.1,
  frameY: 2.1,
};

export function getPhotoTransform(id: string): {
  position: THREE.Vector3;
  normal: THREE.Vector3;
} | null {
  const idx = PHOTOS.findIndex((p) => p.id === id);
  if (idx < 0) return null;
  const onLeft = idx < LAYOUT.perSide;
  const i = onLeft ? idx : idx - LAYOUT.perSide;
  const x = onLeft ? LAYOUT.leftX : LAYOUT.rightX;
  const z = LAYOUT.firstZ - i * LAYOUT.spacing;
  return {
    position: new THREE.Vector3(x, LAYOUT.frameY, z),
    normal: new THREE.Vector3(onLeft ? 1 : -1, 0, 0),
  };
}

type GalleryProps = {
  onSelectFrame: (data: {
    id: string;
    position: THREE.Vector3;
    normal: THREE.Vector3;
  }) => void;
  focusedId: string | null;
};

export function Gallery({ onSelectFrame, focusedId }: GalleryProps) {
  const { perSide, spacing, firstZ, leftX, rightX, frameY } = LAYOUT;

  const centerZ = (CORRIDOR.startZ + CORRIDOR.endZ) / 2;
  const planeLength = CORRIDOR.length + 10;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, centerZ]} receiveShadow>
        <planeGeometry args={[CORRIDOR.width, planeLength]} />
        <meshStandardMaterial color="#1a1a1d" roughness={0.6} metalness={0.1} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CORRIDOR.height, centerZ]}>
        <planeGeometry args={[CORRIDOR.width, planeLength]} />
        <meshStandardMaterial color="#0f0f11" roughness={0.9} />
      </mesh>

      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[-CORRIDOR.width / 2, CORRIDOR.height / 2, centerZ]}
        receiveShadow
      >
        <planeGeometry args={[planeLength, CORRIDOR.height]} />
        <meshStandardMaterial color="#e9e4dc" roughness={0.85} />
      </mesh>

      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[CORRIDOR.width / 2, CORRIDOR.height / 2, centerZ]}
        receiveShadow
      >
        <planeGeometry args={[planeLength, CORRIDOR.height]} />
        <meshStandardMaterial color="#e9e4dc" roughness={0.85} />
      </mesh>

      <mesh
        position={[0, CORRIDOR.height / 2, CORRIDOR.endZ - 0.01]}
        rotation={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[CORRIDOR.width, CORRIDOR.height]} />
        <meshStandardMaterial color="#d8d2c6" roughness={0.9} />
      </mesh>

      <ThankYouWall zPosition={CORRIDOR.endZ + 0.05} corridorHeight={CORRIDOR.height} />

      {Array.from({ length: perSide }).map((_, i) => {
        const z = firstZ - i * spacing;
        const leftPhoto = PHOTOS[i];
        const rightPhoto = PHOTOS[i + perSide];

        return (
          <group key={i}>
            {leftPhoto && (
              <Frame
                photo={leftPhoto}
                position={[leftX, frameY, z]}
                rotationY={Math.PI / 2}
                onSelect={onSelectFrame}
                focusedId={focusedId}
              />
            )}
            {rightPhoto && (
              <Frame
                photo={rightPhoto}
                position={[rightX, frameY, z]}
                rotationY={-Math.PI / 2}
                onSelect={onSelectFrame}
                focusedId={focusedId}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}
