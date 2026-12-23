import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { ContactForm } from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Brochure e prezzi",
  description: "Servizi, prezzi e modalità di lavoro di Riccardo Orsini Photography.",
};

export default function BrochurePage() {
  return (
    <>
      <SiteHeader />
      <main className="brochure-page">
        <section className="brochure-hero page-top">
          <p className="eyebrow">Brochure / Servizi &amp; prezzi</p>
          <h1>
            Ogni storia ha
            <br />
            il suo <em>ritmo.</em>
          </h1>
          <p className="brochure-hero__intro">
            Due formule chiare, da adattare alle persone e al progetto.
            Nessuna sorpresa: prima di iniziare saprai sempre cosa aspettarti.
          </p>
          <a className="circle-cta circle-cta--dark" href="#piani" aria-label="Scopri i piani">
            <span>Scopri</span><span className="arrow-glyph" aria-hidden="true">↓︎</span>
          </a>
        </section>

        <section className="pricing section-pad" id="piani">
          <p className="section-index">01 / Piani</p>
          <div className="pricing-grid">
            <article className="price-card">
              <div className="price-card__top">
                <p>Piano 01 / Digital</p>
                <span>Per shooting personali e storie agili</span>
              </div>
              <h2>Digitale illimitato</h2>
              <p className="price">€ 200</p>
              <ul>
                <li>Consegna digitale in alta risoluzione</li>
                <li>Scatti illimitati: ricevi tutte le fotografie riuscite e post-prodotte</li>
                <li>Galleria privata per vedere e scaricare tutto al tuo ritmo</li>
              </ul>
              <div className="price-card__extra">
                <p>Extra / Stampa</p>
                <div><span>+ 50 stampe</span><strong>€ 250</strong></div>
                <small>Un modo semplice per portare le fotografie fuori dallo schermo.</small>
                <div><span>+ 100 stampe</span><strong>€ 300</strong></div>
                <small>Un set completo, pensato per famiglie, eventi e ricordi da conservare.</small>
              </div>
              <a href="#contatti">Richiedi disponibilità <span className="arrow-glyph" aria-hidden="true">↗︎</span></a>
            </article>

            <article className="price-card price-card--dark">
              <div className="price-card__top">
                <p>Piano 02 / Full coverage</p>
                <span>Per eventi, reportage, brand e giornate complete</span>
              </div>
              <h2>Giornata creativa</h2>
              <p className="price"><small>da</small> € 250</p>
              <ul className="price-options">
                <li><span>4h+</span><strong>€ 250</strong></li>
                <li><span>8h+</span><strong>€ 300</strong></li>
                <li><span>+ 1 giorno</span><strong>€ 450</strong></li>
              </ul>
              <div className="price-card__extra">
                <p>Extra / Su richiesta</p>
                <p>Fine art album e stampe · consegna express · short video clip · uso commerciale · trasferte fuori città.</p>
              </div>
              <a href="#contatti">Costruiamo il preventivo <span className="arrow-glyph" aria-hidden="true">↗︎</span></a>
            </article>
          </div>
          <p className="pricing-note">
            <strong>Trasparenza sui prezzi.</strong> Trasferte fuori città e richieste
            speciali che richiedono un preventivo personalizzato vengono concordate
            separatamente, con ogni variazione definita prima del lavoro.
          </p>
        </section>

        <section className="process section-pad">
          <div className="process__head">
            <p className="section-index">02 / Come funziona</p>
            <h2 className="display-title">Semplice,<br /><em>davvero.</em></h2>
          </div>
          <ol>
            <li>
              <span>01</span>
              <div><h3>Brief · 10 min</h3><p>Una chiacchierata rapida per definire obiettivo, stile, luogo e tempi. Ti guiderò verso ciò che funziona meglio.</p></div>
            </li>
            <li>
              <span>02</span>
              <div><h3>Shooting guidato</h3><p>Niente pose rigide. Indicazioni semplici e discrete; luce, composizione e timing sono il mio lavoro.</p></div>
            </li>
            <li>
              <span>03</span>
              <div><h3>Consegna · Gallery</h3><p>Selezione e post-produzione in galleria privata, pronta per il download. Le stampe arrivano preparate per ritiro o spedizione.</p></div>
            </li>
          </ol>
        </section>

        <section className="contact-section section-pad" id="contatti">
          <div className="contact-section__intro">
            <p className="section-index">03 / Appuntamento</p>
            <h2>
              Raccontami
              <br />
              cosa hai <em>in mente.</em>
            </h2>
            <p>
              Compila il form con qualche dettaglio. Ti ricontatterò per un
              primo confronto, senza impegno, e capiremo insieme la direzione giusta.
            </p>
            <a className="contact-email" href="mailto:orsiniphotograph@gmail.com">
              orsiniphotograph@gmail.com
            </a>
          </div>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
