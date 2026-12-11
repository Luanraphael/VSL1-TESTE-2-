"use client";

import { useEffect, useState } from "react";

const BASE = 1228;
const SPREAD = 40;

// Sobe e desce de leve em volta de 1228, a cada 2 a 4 segundos, sem sair da faixa 1188–1268.
export default function ViewerCount() {
  const [viewers, setViewers] = useState(BASE);

  useEffect(() => {
    let timer = 0;
    const step = () => {
      setViewers((current) => {
        const delta = Math.round((Math.random() - 0.5) * 12);
        const pull = Math.round((BASE - current) / 10);
        return Math.min(BASE + SPREAD, Math.max(BASE - SPREAD, current + delta + pull)) || current;
      });
      timer = window.setTimeout(step, 2000 + Math.random() * 2000);
    };
    timer = window.setTimeout(step, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="vsl-viewers" aria-live="off">
      <span className="vsl-live-dot" aria-hidden="true" />
      <span>
        <strong>{viewers}</strong> personas viendo ahora
      </span>
    </div>
  );
}
