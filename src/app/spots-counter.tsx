"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "vsl-spots-left-v2";
const START = 30;
const LAST_DROP = 3;
// Chega em 3 dois minutos antes do fim e cai para 2 no último minuto.
const REACH_LAST_DROP_BEFORE_END = 120;
const FINAL_MINUTE = 60;
const FALLBACK_DURATION = 1768;

// Variação fixa de cada intervalo, para a queda não parecer um relógio (sempre a mesma em cada visita).
const JITTER = [
  1, 0.85, 1.15, 0.9, 1.1, 0.8, 1.2, 0.95, 1.05, 0.85, 1.15, 0.9, 1.1, 1, 0.8, 1.2, 0.95, 1.05, 0.9, 1.1, 0.85, 1.15,
  1, 0.9, 1.1, 0.95, 1.05,
];

/**
 * Vagas no tempo do vídeo: começa em 30 no pitch e desce sem parar até 3. Os primeiros intervalos
 * são de 2 a 4s (quando todo mundo olha para o botão) e vão crescendo até ~35s perto do fim.
 * Fica em 3 até o último minuto, quando cai para 2 (nunca menos que isso).
 */
function spotsAt(time: number, duration: number, pitchSeconds: number) {
  const end = duration || FALLBACK_DURATION;
  if (time >= end - FINAL_MINUTE) return LAST_DROP - 1;

  const window = end - REACH_LAST_DROP_BEFORE_END - pitchSeconds;
  const drops = START - LAST_DROP;
  const weights = Array.from({ length: drops }, (_, k) => (1 + 16 * (k / (drops - 1)) ** 1.6) * JITTER[k % JITTER.length]);
  const unit = window / weights.reduce((sum, w) => sum + w, 0);

  let at = pitchSeconds;
  let spots = START;
  for (const weight of weights) {
    at += weight * unit;
    if (time < at) break;
    spots--;
  }
  return spots;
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
    }, 250);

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
