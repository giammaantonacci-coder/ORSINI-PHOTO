import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Chi sono",
  description: "L’approccio fotografico di Riccardo Orsini: ascolto, direzione e istinto.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="about-hero page-top">
          <p className="eyebrow">Chi sono / Riccardo Orsini</p>
          <h1>
            Prima sento.
            <br />
            Poi <em>scatto.</em>
          </h1>
          <div className="about-hero__visual">
            <img src="/images/portrait-dark.webp" alt="Ritratto editoriale su fondo scuro" />
            <img className="about-hero__mark" src="/logo.png" alt="" />
            <p>La fotografia migliore non interrompe il momento. Lo riconosce.</p>
          </div>
        </section>

        <section className="about-intro section-pad">
          <p className="section-index">01 / Punto di vista</p>
          <div className="about-intro__body">
            <h2>
              Sono Riccardo. Fotografo persone, relazioni e identità senza
              togliere loro <em>verità.</em>
            </h2>
            <div className="about-intro__copy">
              <p>
                Il mio lavoro nasce dall’osservazione. Prima di pensare alla
                luce o alla composizione, cerco il ritmo giusto: quello in cui
                chi ho davanti smette di sentirsi osservato.
              </p>
              <p>
                Nei matrimoni seguo l’energia del giorno. Per un brand costruisco
                un linguaggio coerente. Nei ritratti guido quanto basta, lasciando
                spazio a ciò che rende ogni persona riconoscibile.
              </p>
            </div>
          </div>
        </section>

        <section className="about-collage">
          <figure className="about-collage__wide">
            <img src="/images/brand-landscape.webp" alt="Paesaggio della campagna Radici" loading="lazy" />
          </figure>
          <figure className="about-collage__portrait">
            <img src="/images/wedding-bride-gate.webp" alt="Sposa davanti a un cancello in pietra" loading="lazy" />
          </figure>
          <div className="about-collage__quote">
            <span>“</span>
            <p>Non cerco la perfezione. Cerco l’immagine che ti fa tornare lì.</p>
          </div>
        </section>

        <section className="method section-pad">
          <div className="method__head">
            <p className="section-index">02 / Metodo</p>
            <h2 className="display-title">
              Chiaro.
              <br />
              <em>Umano.</em>
              <br />
              Preciso.
            </h2>
          </div>
          <ol className="method__list">
            <li>
              <span>01</span>
              <div><h3>Ascolto</h3><p>Partiamo da ciò che vuoi far sentire, non da una lista di pose.</p></div>
            </li>
            <li>
              <span>02</span>
              <div><h3>Direzione</h3><p>Creo un riferimento visivo, definisco luce, ritmo e dettagli.</p></div>
            </li>
            <li>
              <span>03</span>
              <div><h3>Presenza</h3><p>Durante lo shooting guido con discrezione e lascio accadere il resto.</p></div>
            </li>
            <li>
              <span>04</span>
              <div><h3>Selezione</h3><p>Ogni immagine consegnata è scelta e rifinita con intenzione.</p></div>
            </li>
          </ol>
        </section>

        <section className="about-end">
          <img src="/images/wedding-toast.webp" alt="Sposo che brinda durante il ricevimento" loading="lazy" />
          <div>
            <p className="eyebrow eyebrow--light">La tua storia è la prossima?</p>
            <h2>Conosciamoci.</h2>
            <Link className="outline-cta" href="/brochure#contatti">
              Prenota un incontro <span className="arrow-glyph" aria-hidden="true">↗︎</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
