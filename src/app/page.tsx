import SpotsCounter from "./spots-counter";
import VslPlayer from "./vsl-player";

const CHECKOUT = "https://pay.hotmart.com/K108878167C?checkoutMode=10";

// O botão só aparece no pitch da VSL (20:27).
const PITCH_SECONDS = 20 * 60 + 27;

export default function Home() {
  return (
    <>
      <div className="vsl-bar" role="alert">
        <strong>¡Aviso!</strong> Este video solo estará disponible hasta las 23:59 de hoy.
      </div>

      <main className="vsl-main">
        <h1 className="vsl-title">
          Esta extraña frase de 6 palabras te dará <span className="vsl-accent">control absoluto</span> sobre
          cualquier hombre <span className="vsl-warning">(No uses esto con hombres casados)</span>
        </h1>

        <p className="vsl-lead">¡Míralo ahora antes de que salga del aire!&nbsp;🚨</p>

        <VslPlayer pitchSeconds={PITCH_SECONDS} ctaSelector=".vsl-cta" />

        <div className="vsl-cta">
          <SpotsCounter pitchSeconds={PITCH_SECONDS} />

          <a className="vsl-button" href={CHECKOUT}>
            QUIERO ASEGURAR MI LUGAR AHORA
          </a>
        </div>
      </main>
    </>
  );
}
