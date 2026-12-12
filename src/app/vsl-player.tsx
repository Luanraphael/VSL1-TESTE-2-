"use client";

import { useEffect } from "react";
import ViewerCount from "./viewer-count";

const VIDEO_ID = "6b1c9ef1b1af2f1873bee066";
const PLAYER_SRC =
  "https://scripts.converteai.net/46297f0e-da56-4b17-a761-6026820d11d1/players/6b1c9ef1b1af2f1873bee066/v4/player.js";

// Embed da VTurb exatamente como veio do painel (o script é injetado abaixo).
const EMBED_HTML = `<vturb-smartplayer id="vid-${VIDEO_ID}" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 177.77777777777777% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>`;

type SmartPlayer = HTMLElement & {
  displayHiddenElements?: (seconds: number, selectors: string[], options?: { persist?: boolean; display?: string }) => void;
};

/**
 * Player da VTurb. Quando o vídeo chega no pitch, a própria VTurb mostra o CTA
 * (displayHiddenElements segue o tempo do vídeo, então pausar ou voltar não adianta o botão)
 * e guarda isso, para o botão já aparecer se a pessoa voltar à página.
 */
export default function VslPlayer({ pitchSeconds, ctaSelector }: { pitchSeconds: number; ctaSelector: string }) {
  useEffect(() => {
    const player = document.getElementById(`vid-${VIDEO_ID}`) as SmartPlayer | null;
    if (!player) return;

    const onReady = () => player.displayHiddenElements?.(pitchSeconds, [ctaSelector], { persist: true, display: "flex" });
    player.addEventListener("player:ready", onReady, { once: true });

    if (!document.querySelector(`script[src="${PLAYER_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = PLAYER_SRC;
      script.async = true;
      document.head.appendChild(script);
    }

    return () => player.removeEventListener("player:ready", onReady);
  }, [pitchSeconds, ctaSelector]);

  return (
    <div className="vsl-player">
      <div dangerouslySetInnerHTML={{ __html: EMBED_HTML }} />
      <ViewerCount />
    </div>
  );
}
