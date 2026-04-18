"use client";

import { useEffect, useRef, useState } from "react";

type BackgroundMusicProps = {
  src?: string;
  initialVolume?: number;
};

export default function BackgroundMusic({
  src = "/music.mp3",
  initialVolume = 0.15,
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState(initialVolume);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = initialVolume;
    audioRef.current = audio;

    const onError = () => setUnavailable(true);
    audio.addEventListener("error", onError);

    const tryPlay = () => {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };

    tryPlay();

    const onInteract = () => {
      tryPlay();
    };
    window.addEventListener("pointerdown", onInteract);
    window.addEventListener("keydown", onInteract);

    return () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [src, initialVolume]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  if (unavailable) return null;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const isSilent = muted || volume === 0;

  return (
    <div className="fixed bottom-6 left-6 z-30 select-none">
      <div className="flex items-center gap-2">
        <button
          onClick={togglePlay}
          aria-label={playing ? "Pausar música" : "Tocar música"}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:bg-black/70 transition-all cursor-pointer pointer-events-auto"
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <rect x="2" y="1.5" width="3" height="9" rx="0.5" />
              <rect x="7" y="1.5" width="3" height="9" rx="0.5" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M3 1.5 L10 6 L3 10.5 Z" />
            </svg>
          )}
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Volume"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:bg-black/70 transition-all cursor-pointer pointer-events-auto"
        >
          {isSilent ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 5 H4 L7 2 V12 L4 9 H2 Z" />
              <path d="M10 5 L13 8 M13 5 L10 8" />
            </svg>
          ) : (
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 5 H4 L7 2 V12 L4 9 H2 Z" />
              {volume > 0.33 && <path d="M9.5 4.5 Q11 7 9.5 9.5" />}
              {volume > 0.66 && <path d="M11.5 3 Q14 7 11.5 11" />}
            </svg>
          )}
        </button>

        <div
          className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ease-out pointer-events-auto ${
            open
              ? "max-w-[180px] opacity-100 ml-1"
              : "max-w-0 opacity-0 ml-0"
          }`}
        >
          <div className="flex items-center gap-2 px-3 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                setVolume(v);
                if (v > 0 && muted) setMuted(false);
              }}
              className="museu-volume w-32 accent-white/80 cursor-pointer"
              aria-label="Ajustar volume"
            />
            <button
              onClick={() => setMuted((m) => !m)}
              className="text-[10px] uppercase tracking-[0.25em] text-white/55 hover:text-white transition-colors cursor-pointer"
            >
              {muted ? "Ativar" : "Mudo"}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.museu-volume) {
          height: 2px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          appearance: none;
          -webkit-appearance: none;
        }
        :global(.museu-volume::-webkit-slider-thumb) {
          appearance: none;
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        :global(.museu-volume::-webkit-slider-thumb:hover) {
          transform: scale(1.2);
        }
        :global(.museu-volume::-moz-range-thumb) {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
