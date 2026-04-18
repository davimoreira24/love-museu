"use client";

import { Text } from "@react-three/drei";

type ThankYouWallProps = {
  zPosition: number;
  corridorHeight: number;
};

const INK = "#3a2e22";
const INK_SOFT = "#5a4a3a";
const INK_ACCENT = "#8a3a2e";

export function ThankYouWall({ zPosition, corridorHeight }: ThankYouWallProps) {
  const baseY = corridorHeight * 0.55;
  const maxWidth = 6;

  return (
    <group position={[0, baseY, zPosition]}>
      <Text
        position={[0, 1.55, 0]}
        fontSize={0.09}
        letterSpacing={0.35}
        color={INK_SOFT}
        anchorX="center"
        anchorY="middle"
      >
        — UM AGRADECIMENTO —
      </Text>

      <mesh position={[0, 1.35, 0]}>
        <planeGeometry args={[1.6, 0.005]} />
        <meshBasicMaterial color={INK_SOFT} />
      </mesh>

      <Text
        position={[0, 0.95, 0]}
        fontSize={0.32}
        letterSpacing={0.18}
        color={INK}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.008}
        outlineColor={INK}
      >
        A BRUNA
      </Text>

      <Text
        position={[0, -0.1, 0]}
        fontSize={0.13}
        color={INK}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        maxWidth={maxWidth}
        lineHeight={1.7}
      >
        {`Obrigado por cada riso, cada silêncio,\ncada manhã e cada volta pra casa.\n\nQue a gente continue colecionando\nesses dias — expandindo este museu,\nenchendo toda parede vazia\ncom mais memórias nossas.`}
      </Text>

      <mesh position={[0, -1.2, 0]}>
        <planeGeometry args={[0.8, 0.004]} />
        <meshBasicMaterial color={INK_SOFT} />
      </mesh>

      <Text
        position={[0, -1.4, 0]}
        fontSize={0.12}
        color={INK_SOFT}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        eu te amo,
      </Text>

      <Text
        position={[0, -1.85, 0]}
        fontSize={0.42}
        color={INK_ACCENT}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor={INK_ACCENT}
        letterSpacing={0.02}
      >
        Davi
      </Text>

      <Text
        position={[0, -2.3, 0]}
        fontSize={0.22}
        color={INK_ACCENT}
        anchorX="center"
        anchorY="middle"
      >
        ♡
      </Text>

      <pointLight
        position={[0, 0.5, 1.2]}
        intensity={6}
        distance={8}
        color="#ffd9a8"
      />
      <pointLight
        position={[0, -1.3, 1.0]}
        intensity={3.5}
        distance={5}
        color="#ffbfa0"
      />
    </group>
  );
}
