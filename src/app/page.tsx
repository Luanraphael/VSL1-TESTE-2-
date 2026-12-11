import SpotsCounter from "./spots-counter";
import VslPlayer from "./vsl-player";

const CHECKOUT = "https://pay.hotmart.com/K108878167C?checkoutMode=10";
const OLD_PRICE = "$497";
const PRICE = "$47";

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

        <p className="vsl-lead">¡Míralo ahora!</p>

        <VslPlayer pitchSeconds={PITCH_SECONDS} ctaSelector=".vsl-cta" />

        <div className="vsl-cta">
          <SpotsCounter pitchSeconds={PITCH_SECONDS} />

          <p className="vsl-price">
            <span className="vsl-price-old">
              De <s>{OLD_PRICE}</s> por solo
            </span>
            <span className="vsl-price-now">{PRICE}</span>
          </p>

          <a className="vsl-button" href={CHECKOUT}>
            QUIERO ASEGURAR MI LUGAR AHORA
          </a>

          <p className="vsl-currency">Puedes pagar en tu moneda local</p>
        </div>
      </main>
    </>
  );
}
