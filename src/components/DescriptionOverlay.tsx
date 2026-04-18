"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Photo } from "./photos";

type DescriptionOverlayProps = {
  photo: Photo | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
};

export default function DescriptionOverlay({
  photo,
  onClose,
  onPrev,
  onNext,
}: DescriptionOverlayProps) {
  const [displayed, setDisplayed] = useState<Photo | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const isMountedRef = useRef(false);

  useEffect(() => {
    if (photo) {
      setDisplayed(photo);
      return;
    }
    if (!panelRef.current || !displayed) {
      setDisplayed(null);
      return;
    }
    const tween = gsap.to(panelRef.current, {
      x: 60,
      opacity: 0,
      filter: "blur(6px)",
      duration: 0.4,
      ease: "power3.in",
      onComplete: () => {
        setDisplayed(null);
        isMountedRef.current = false;
      },
    });
    return () => {
      tween.kill();
    };
  }, [photo, displayed]);

  useLayoutEffect(() => {
    if (!displayed || !panelRef.current) return;

    const lines = linesRef.current?.querySelectorAll<HTMLElement>(
      "[data-animate]",
    );

    if (!isMountedRef.current) {
      isMountedRef.current = true;

      gsap.set(panelRef.current, {
        opacity: 0,
        x: 80,
        filter: "blur(8px)",
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(panelRef.current, {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.7,
      });
      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.7, ease: "power3.inOut" },
          "-=0.45",
        );
      }
      if (lines && lines.length > 0) {
        tl.fromTo(
          lines,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06 },
          "-=0.55",
        );
      }
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (ruleRef.current) {
      tl.fromTo(
        ruleRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
      );
    }
    if (lines && lines.length > 0) {
      tl.fromTo(
        lines,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04 },
        "<",
      );
    }
  }, [displayed?.id]);

  if (!displayed) return null;

  return (
    <div
      ref={panelRef}
      className="fixed top-1/2 right-4 sm:right-8 -translate-y-1/2 z-30 w-[min(380px,calc(100vw-2rem))] pointer-events-auto"
      style={{ opacity: 0 }}
    >
      <div
        className="relative bg-black/55 backdrop-blur-2xl border border-white/10 rounded-2xl p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M1 1 L13 13 M13 1 L1 13" />
          </svg>
        </button>

        <div ref={linesRef} className="flex flex-col">
          <span
            data-animate
            className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-3"
          >
            Obra nº {displayed.id}
          </span>

          <h2
            data-animate
            className="font-[family-name:var(--font-hand)] text-4xl sm:text-5xl text-white leading-tight mb-2"
          >
            {displayed.title}
          </h2>

          <p
            data-animate
            className="text-white/75 text-sm tracking-wide mb-4"
          >
            {displayed.author}{" "}
            <span className="text-white/40">· {displayed.year}</span>
          </p>

          <span
            ref={ruleRef}
            className="block h-px w-full bg-gradient-to-r from-white/40 via-white/15 to-transparent mb-4"
          />

          <p
            data-animate
            className="text-[11px] uppercase tracking-[0.25em] text-white/45 mb-3"
          >
            {displayed.medium}
          </p>

          <p
            data-animate
            className="text-white/80 text-sm leading-relaxed font-light"
          >
            {displayed.description}
          </p>

          {(onPrev || onNext) && (
            <div
              data-animate
              className="mt-7 flex items-center justify-between gap-3"
            >
              <button
                onClick={onPrev}
                disabled={!onPrev}
                aria-label="Foto anterior"
                className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/55 hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span className="w-7 h-7 flex items-center justify-center border border-white/25 rounded-full group-hover:border-white/60 group-hover:bg-white/5 transition-all">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 1 L2 5 L6 9" />
                  </svg>
                </span>
                anterior
              </button>

              <button
                onClick={onNext}
                disabled={!onNext}
                aria-label="Próxima foto"
                className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/55 hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                próxima
                <span className="w-7 h-7 flex items-center justify-center border border-white/25 rounded-full group-hover:border-white/60 group-hover:bg-white/5 transition-all">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 1 L8 5 L4 9" />
                  </svg>
                </span>
              </button>
            </div>
          )}

          <div
            data-animate
            className="mt-5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/35"
          >
            <kbd className="px-1.5 py-0.5 border border-white/15 rounded text-white/50 font-mono text-[9px] normal-case tracking-normal">
              ←
            </kbd>
            <kbd className="px-1.5 py-0.5 border border-white/15 rounded text-white/50 font-mono text-[9px] normal-case tracking-normal">
              →
            </kbd>
            <span className="px-1">navegar</span>
            <span className="text-white/20">·</span>
            <kbd className="px-1.5 py-0.5 border border-white/15 rounded text-white/50 font-mono text-[9px] normal-case tracking-normal">
              Esc
            </kbd>
            <span className="px-1">sair</span>
          </div>
        </div>
      </div>
    </div>
  );
}
