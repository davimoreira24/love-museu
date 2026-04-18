"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Text, useTexture } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import type { Photo } from "./photos";

type FrameProps = {
  photo: Photo;
  position: [number, number, number];
  rotationY: number;
  focusedId: string | null;
  onSelect: (data: {
    id: string;
    position: THREE.Vector3;
    normal: THREE.Vector3;
  }) => void;
};

const FRAME_W = 2.2;
const FRAME_H = 2.9;
const BORDER = 0.12;

export function Frame({
  photo,
  position,
  rotationY,
  focusedId,
  onSelect,
}: FrameProps) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const isFocused = focusedId === photo.id;
  const someOtherFocused = focusedId !== null && !isFocused;

  const texture = useTexture(photo.url);

  const { innerW, innerH } = useMemo(() => {
    const img = texture.image as
      | { width: number; height: number }
      | undefined;
    if (!img || !img.width || !img.height) {
      return { innerW: FRAME_W, innerH: FRAME_H };
    }
    const ar = img.width / img.height;
    const frameAr = FRAME_W / FRAME_H;
    if (ar >= frameAr) {
      return { innerW: FRAME_W, innerH: FRAME_W / ar };
    }
    return { innerW: FRAME_H * ar, innerH: FRAME_H };
  }, [texture]);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  const opacityRef = useRef({ value: 1 });

  useEffect(() => {
    const target = someOtherFocused ? 0.25 : 1;
    gsap.to(opacityRef.current, {
      value: target,
      duration: 0.6,
      ease: "power3.out",
    });
  }, [someOtherFocused]);

  useFrame(() => {
    if (!group.current) return;
    group.current.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const material = mesh.material as
          | THREE.MeshStandardMaterial
          | THREE.MeshBasicMaterial;
        if (material && "opacity" in material) {
          material.transparent = true;
          material.opacity = opacityRef.current.value;
        }
      }
    });
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!group.current) return;

    const worldPos = new THREE.Vector3();
    group.current.getWorldPosition(worldPos);

    const normal = new THREE.Vector3(0, 0, 1)
      .applyQuaternion(group.current.getWorldQuaternion(new THREE.Quaternion()))
      .normalize();

    onSelect({ id: photo.id, position: worldPos, normal });
  };

  return (
    <group
      ref={group}
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={handleClick}
    >
      <mesh position={[0, 0, 0.01]} castShadow>
        <boxGeometry args={[FRAME_W + BORDER * 2, FRAME_H + BORDER * 2, 0.08]} />
        <meshStandardMaterial
          color={hovered || isFocused ? "#f5e9c9" : "#efe3c2"}
          metalness={0.4}
          roughness={0.35}
          transparent
        />
      </mesh>

      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[FRAME_W, FRAME_H]} />
        <meshBasicMaterial color="#0a0a0a" transparent />
      </mesh>

      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[innerW, innerH]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>

      <Text
        position={[0, -FRAME_H / 2 - BORDER - 0.22, 0.08]}
        fontSize={0.12}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="#000"
      >
        {photo.title}
      </Text>
      <Text
        position={[0, -FRAME_H / 2 - BORDER - 0.38, 0.08]}
        fontSize={0.08}
        color="#cfcfcf"
        anchorX="center"
        anchorY="middle"
      >
        {photo.author}
      </Text>

      <pointLight
        position={[0, FRAME_H / 2 + 0.6, 0.6]}
        intensity={isFocused ? 14 : hovered ? 8 : 4}
        distance={isFocused ? 7 : 5}
        color="#ffdca8"
      />
    </group>
  );
}
