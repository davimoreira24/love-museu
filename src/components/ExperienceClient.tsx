"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import WelcomeSplash from "./WelcomeSplash";
import BackgroundMusic from "./BackgroundMusic";

const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => null,
});

export default function ExperienceClient() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      <Experience />
      {splashDone && <BackgroundMusic src="/music.mp3" initialVolume={0.15} />}
      {!splashDone && (
        <WelcomeSplash onEnter={() => setSplashDone(true)} />
      )}
    </>
  );
}
