"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "vsl-spots-left";
const START = 23;

/**
 * Vagas no tempo do vídeo: 23 no pitch, 17 após 10s, 9 após mais 30s, 5 após mais 60s,
 * 3 após mais 2min, 2 nos últimos 5min da VSL e 1 nos últimos 2min (nunca chega a 0).
 */
function spotsAt(time: number, duration: number, pitchSeconds: number) {
  if (duration && time >= duration - 120) return 1;
  if (duration && time >= duration - 300) return 2;
  const sincePitch = time - pitchSeconds;
  if (sincePitch >= 220) return 3;
  if (sincePitch >= 100) return 5;
  if (sincePitch >= 40) return 9;
  if (sincePitch >= 10) return 17;
  return START;
}

type SmartPlayer = HTMLElement & { currentTime?: number; duration?: number };

// O número só desce: voltar o vídeo ou recarregar a página não devolve vagas.
export default function SpotsCounter({ pitchSeconds }: { pitchSeconds: number }) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let current = START;
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (saved >= 1 && saved < START) current = saved;
    } catch {}

    const render = () => {
      const el = numberRef.current;
      if (!el || el.textContent === String(current)) return;
      el.textContent = String(current);
      el.classList.remove("is-dropping");
      void el.offsetWidth;
      el.classList.add("is-dropping");
    };
    render();

    const interval = window.setInterval(() => {
      const player = document.querySelector<SmartPlayer>("vturb-smartplayer");
      const time = player?.currentTime ?? 0;
      if (time < pitchSeconds) return;
      const next = Math.min(current, spotsAt(time, player?.duration ?? 0, pitchSeconds));
      if (next === current) return;
      current = next;
      try {
        localStorage.setItem(STORAGE_KEY, String(current));
      } catch {}
      render();
    }, 500);

    return () => clearInterval(interval);
  }, [pitchSeconds]);

  return (
    <div className="vsl-spots">
      <p className="vsl-spots-label">
        Lugares restantes <span aria-hidden="true">⚠️</span>
      </p>
      <span ref={numberRef} className="vsl-spots-number" aria-live="polite">
        {START}
      </span>
    </div>
  );
}
