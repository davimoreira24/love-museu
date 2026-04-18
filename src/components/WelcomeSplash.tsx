"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type WelcomeSplashProps = {
  imageSrc?: string;
  onEnter: () => void;
};

export default function WelcomeSplash({
  imageSrc = "/welcome.png",
  onEnter,
}: WelcomeSplashProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const polaroidRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (!polaroidRef.current || !titleRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      bgRef.current,
      { opacity: 0 },
      { opacity: 0.3, duration: 1.2 },
    )
      .fromTo(
        polaroidRef.current,
        { opacity: 0, y: 30, scale: 0.92, rotation: -8 },
        { opacity: 1, y: 0, scale: 1, rotation: -3, duration: 0.9 },
        "-=0.8",
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.5",
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.4",
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.3",
      );

    return () => {
      tl.kill();
      const targets: Element[] = [
        bgRef.current,
        polaroidRef.current,
        titleRef.current,
        subtitleRef.current,
        buttonRef.current,
      ].filter((el) => el !== null) as Element[];
      if (targets.length > 0) {
        gsap.set(targets, { clearProps: "all" });
      }
    };
  }, []);

  const handleEnter = () => {
    if (isLeaving) return;
    setIsLeaving(true);

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: onEnter,
    });

    tl.to([titleRef.current, subtitleRef.current, buttonRef.current], {
      opacity: 0,
      y: -10,
      duration: 0.4,
      stagger: 0.05,
    })
      .to(
        polaroidRef.current,
        { scale: 6, rotation: 0, opacity: 0, duration: 1.4 },
        "-=0.2",
      )
      .to(bgRef.current, { opacity: 0, duration: 0.9 }, "-=1.0")
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.4, pointerEvents: "none" },
        "-=0.4",
      );
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #141014 0%, #06060a 60%, #000 100%)",
      }}
    >
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${imageSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(40px) saturate(1.1)",
          transform: "scale(1.15)",
        }}
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative flex flex-col items-center gap-4 sm:gap-5 px-6 text-center max-h-[95vh]">
        <h1
          ref={titleRef}
          className="font-[family-name:var(--font-hand)] text-4xl sm:text-5xl md:text-6xl text-white/95 leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
        >
          Museu de Davi <span className="text-rose-200/90">&</span> Bruna
        </h1>

        <div
          ref={polaroidRef}
          className="relative bg-[#f6efe1] p-3 pb-10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),0_0_30px_rgba(255,200,150,0.15)]"
          style={{ width: "min(240px, 55vw)" }}
        >
          <div
            className="absolute -top-2 left-1/2 w-20 h-5 bg-yellow-100/70 backdrop-blur-sm"
            style={{
              transform: "translateX(-50%) rotate(-2deg)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            }}
          />

          <div
            className="relative aspect-[4/5] overflow-hidden"
            style={{
              backgroundImage: `url(${imageSrc})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.15)",
            }}
          />

          <p className="absolute bottom-2 left-0 right-0 text-center font-[family-name:var(--font-hand)] text-xl text-neutral-700">
            nós dois, sempre
          </p>
        </div>

        <p
          ref={subtitleRef}
          className="font-[family-name:var(--font-hand)] text-xl sm:text-2xl text-white/80 italic"
        >
          uma galeria de nós
        </p>

        <button
          ref={buttonRef}
          onClick={handleEnter}
          disabled={isLeaving}
          className="group relative px-8 py-3 text-xs uppercase tracking-[0.4em] text-white/80 border border-white/30 rounded-full backdrop-blur-sm bg-white/5 hover:bg-white/10 hover:text-white hover:border-white/60 transition-all duration-500 disabled:opacity-0 cursor-pointer"
        >
          <span className="relative z-10">Clique para iniciar</span>
          <span
            className="absolute inset-0 rounded-full border border-white/20 animate-ping pointer-events-none"
            style={{ animationDuration: "2.5s" }}
          />
        </button>
      </div>
    </div>
  );
}
