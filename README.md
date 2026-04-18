# Museu — Galeria Imersiva 3D

Galeria de fotos 3D imersiva feita com **Next.js**, **React Three Fiber**, **Drei** e **GSAP**.

## Stack

- Next.js 16 (App Router, Turbopack)
- React Three Fiber 9 / three 0.184
- @react-three/drei (`Image`, `ScrollControls`, `Environment`, `PerspectiveCamera`, `Text`)
- GSAP 3 para animar o foco da câmera nos quadros
- Tailwind CSS 4 para o HUD 2D

## Como rodar

Requer **Node 22** e **pnpm**.

```bash
nvm use 22
pnpm install
pnpm dev
```

Abra `http://localhost:3000` (ou a porta indicada no terminal).

## Como usar

- **Scroll** na página: você "caminha" pelo corredor (controlado por `<ScrollControls />` do Drei).
- **Clique** em um quadro: a câmera é animada com **GSAP** até o ponto ideal de visualização, olhando diretamente para a obra.
- **Clique** no espaço vazio (piso/parede/teto) ou clique de novo no mesmo quadro: a câmera volta para o fluxo do corredor.

## Estrutura

```
src/
├── app/
│   ├── layout.tsx        # Layout raiz com meta e fontes
│   ├── page.tsx          # Monta o HUD + Experience
│   └── globals.css
└── components/
    ├── ExperienceClient.tsx  # Wrapper client com dynamic import (ssr: false)
    ├── Experience.tsx        # <Canvas/>, <ScrollControls/>, <Environment/>, câmera
    ├── Gallery.tsx           # Chão, paredes, teto e distribuição dos quadros
    ├── Frame.tsx             # Quadro individual com <Image/> do Drei + títulos
    └── photos.ts             # Metadados das 10 obras (Picsum como fonte)
```

## Requisitos do prompt

- Ambiente 3D (chão, paredes, teto, parede de fundo) construído via código — nenhum `.blend`.
- `<Image />` do Drei para renderizar cada foto dentro de um quadro emoldurado.
- `<ScrollControls />` com `pages={4}` para o movimento ao scrollar.
- `<Environment preset="city" />` para iluminação baseada em HDR.
- GSAP (`gsap.to`) para animar a posição da câmera em `onClick` dos quadros, com `onUpdate` aplicando `camera.lookAt` no ponto do quadro.
