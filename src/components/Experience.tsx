"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  PerspectiveCamera,
  ScrollControls,
  useScroll,
} from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";
import { Gallery, CORRIDOR, getPhotoTransform } from "./Gallery";
import { PHOTOS, type Photo } from "./photos";
import DescriptionOverlay from "./DescriptionOverlay";

type SelectedFrame = {
  id: string;
  position: THREE.Vector3;
  normal: THREE.Vector3;
};

const FOCUS_DISTANCE = 3.2;
const FOCUS_DURATION = 1.3;
const NAV_DURATION = 0.9;
const RETURN_DURATION = 1.0;

type Mode = "scroll" | "animating" | "focus";

function scrollCameraTarget(offset: number) {
  const z = THREE.MathUtils.lerp(CORRIDOR.startZ, CORRIDOR.endZ + 9, offset);
  const swayDamp = 1 - Math.max(0, (offset - 0.88) / 0.12);
  const sway = Math.sin(offset * Math.PI * 6) * 0.15 * swayDamp;
  const lookBiasZ = THREE.MathUtils.lerp(-5, -3, Math.max(0, (offset - 0.8) / 0.2));
  return {
    position: new THREE.Vector3(sway, 1.7, z),
    lookAt: new THREE.Vector3(sway * 0.4, 1.7 + (offset > 0.9 ? 0.3 : 0), z + lookBiasZ),
  };
}

type SceneProps = {
  focusedId: string | null;
  onSelectFrame: (id: string | null) => void;
};

function Scene({ focusedId, onSelectFrame }: SceneProps) {
  const scroll = useScroll();
  const { camera } = useThree();
  const modeRef = useRef<Mode>("scroll");
  const selectedRef = useRef<SelectedFrame | null>(null);
  const currentTween = useRef<gsap.core.Tween | null>(null);
  const lookTarget = useRef(new THREE.Vector3(0, 1.7, -10));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = scroll.el as HTMLElement | undefined;
      if (!el) return;
      if (e.key === "End") el.scrollTop = el.scrollHeight;
      if (e.key === "Home") el.scrollTop = 0;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [scroll]);

  useFrame(() => {
    if (modeRef.current !== "scroll") return;
    const { position, lookAt } = scrollCameraTarget(scroll.offset);
    camera.position.copy(position);
    lookTarget.current.copy(lookAt);
    camera.lookAt(lookTarget.current);
  });

  const handleFrameClick = useCallback(
    (data: SelectedFrame) => {
      selectedRef.current = data;
      if (focusedId === data.id) {
        onSelectFrame(null);
      } else {
        onSelectFrame(data.id);
      }
    },
    [focusedId, onSelectFrame],
  );

  useEffect(() => {
    currentTween.current?.kill();

    if (focusedId) {
      const sel: SelectedFrame | null =
        selectedRef.current?.id === focusedId
          ? selectedRef.current
          : (() => {
              const t = getPhotoTransform(focusedId);
              return t ? { id: focusedId, ...t } : null;
            })();
      if (!sel) return;

      const isNavigating = modeRef.current === "focus";
      selectedRef.current = sel;

      const target = sel.position
        .clone()
        .add(sel.normal.clone().multiplyScalar(FOCUS_DISTANCE));
      target.y = sel.position.y;

      modeRef.current = "animating";
      const proxy = {
        x: camera.position.x,
        y: camera.position.y,
        z: camera.position.z,
      };

      currentTween.current = gsap.to(proxy, {
        x: target.x,
        y: target.y,
        z: target.z,
        duration: isNavigating ? NAV_DURATION : FOCUS_DURATION,
        ease: "power3.inOut",
        onUpdate: () => {
          camera.position.set(proxy.x, proxy.y, proxy.z);
          camera.lookAt(sel.position);
        },
        onComplete: () => {
          modeRef.current = "focus";
        },
      });
      return;
    }

    if (!focusedId && modeRef.current !== "scroll") {
      const lastZ = selectedRef.current?.position.z ?? camera.position.z;
      const targetOffset = THREE.MathUtils.clamp(
        (lastZ - CORRIDOR.startZ) / (CORRIDOR.endZ + 9 - CORRIDOR.startZ),
        0,
        1,
      );
      const el = scroll.el as HTMLElement | undefined;
      if (el) {
        el.scrollTop = targetOffset * (el.scrollHeight - el.clientHeight);
      }

      const startPos = camera.position.clone();
      const progress = { t: 0 };
      modeRef.current = "animating";

      currentTween.current = gsap.to(progress, {
        t: 1,
        duration: RETURN_DURATION,
        ease: "power3.inOut",
        onUpdate: () => {
          const { position, lookAt } = scrollCameraTarget(scroll.offset);
          camera.position.lerpVectors(startPos, position, progress.t);
          lookTarget.current.copy(lookAt);
          camera.lookAt(lookTarget.current);
        },
        onComplete: () => {
          modeRef.current = "scroll";
          selectedRef.current = null;
        },
      });
    }
  }, [focusedId, camera, scroll]);

  useEffect(() => {
    return () => {
      currentTween.current?.kill();
    };
  }, []);

  return (
    <>
      <PerspectiveCamera
        makeDefault
        fov={55}
        near={0.1}
        far={200}
        position={[0, 1.7, CORRIDOR.startZ]}
      />

      <color attach="background" args={["#050607"]} />
      <fog attach="fog" args={["#050607", 18, 60]} />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[6, 8, 4]}
        intensity={0.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <Environment preset="city" />

      <Gallery
        onSelectFrame={handleFrameClick}
        focusedId={focusedId}
      />
    </>
  );
}

export default function Experience() {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const focusedPhoto: Photo | null =
    PHOTOS.find((p) => p.id === focusedId) ?? null;

  const clearFocus = useCallback(() => setFocusedId(null), []);

  const navigatePhoto = useCallback(
    (delta: number) => {
      setFocusedId((current) => {
        if (!current) return current;
        const idx = PHOTOS.findIndex((p) => p.id === current);
        if (idx < 0) return current;
        const next = (idx + delta + PHOTOS.length) % PHOTOS.length;
        return PHOTOS[next].id;
      });
    },
    [],
  );

  useEffect(() => {
    if (!focusedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") clearFocus();
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        navigatePhoto(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        navigatePhoto(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedId, clearFocus, navigatePhoto]);

  return (
    <>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true }}
        onPointerMissed={clearFocus}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={7} damping={0.25}>
            <Scene focusedId={focusedId} onSelectFrame={setFocusedId} />
          </ScrollControls>
        </Suspense>
      </Canvas>
      <DescriptionOverlay
        photo={focusedPhoto}
        onClose={clearFocus}
        onPrev={() => navigatePhoto(-1)}
        onNext={() => navigatePhoto(1)}
      />
    </>
  );
}
