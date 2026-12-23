import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Informazioni sui cookie utilizzati dal sito Riccardo Orsini Photography.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero legal-hero--cookie">
          <p className="eyebrow">Legal / Cookie</p>
          <h1>
            Cookie
            <br />
            <em>policy.</em>
          </h1>
          <p>Informazioni sui cookie e sugli strumenti tecnici utilizzati dal sito.</p>
          <span>Aggiornata il 23 luglio 2026</span>
        </header>

        <div className="legal-layout section-pad">
          <aside className="legal-index" aria-label="Indice della cookie policy">
            <p className="section-index">In breve</p>
            <p className="legal-summary">
              Nessun cookie pubblicitario, di profilazione o analytics è
              installato da questo sito.
            </p>
            <Link className="text-link" href="/privacy-policy">
              Privacy policy <span className="arrow-glyph" aria-hidden="true">↗︎</span>
            </Link>
          </aside>

          <article className="legal-content">
            <section className="legal-section" id="cookie">
              <span>01</span>
              <div>
                <h2>Cosa sono i cookie</h2>
                <p>
                  I cookie sono piccoli file di testo che un sito può memorizzare
                  sul dispositivo dell’utente. Tecnologie analoghe possono essere
                  utilizzate per consentire funzioni tecniche, ricordare
                  preferenze o misurare il comportamento di navigazione.
                </p>
              </div>
            </section>

            <section className="legal-section" id="utilizzo">
              <span>02</span>
              <div>
                <h2>Cosa utilizza questo sito</h2>
                <p>
                  Il sito non utilizza cookie di profilazione, pubblicitari,
                  social o di analisi statistica e non integra strumenti di
                  tracciamento per finalità commerciali.
                </p>
                <p>
                  L’infrastruttura tecnica di hosting può utilizzare cookie o
                  identificatori strettamente necessari per sicurezza,
                  instradamento del traffico, prevenzione degli abusi e corretta
                  erogazione delle pagine. Questi strumenti non vengono usati
                  da Riccardo Orsini per ricostruire il comportamento dei visitatori.
                </p>
              </div>
            </section>

            <section className="legal-section" id="consenso">
              <span>03</span>
              <div>
                <h2>Consenso</h2>
                <p>
                  Poiché sono utilizzati soltanto strumenti tecnici necessari,
                  non viene mostrato un banner per il consenso. Se in futuro
                  verranno introdotti servizi analytics, pubblicitari o altri
                  strumenti non necessari, questa policy sarà aggiornata e il
                  consenso verrà richiesto prima della loro attivazione.
                </p>
              </div>
            </section>

            <section className="legal-section" id="gestione">
              <span>04</span>
              <div>
                <h2>Gestione dal browser</h2>
                <p>
                  Puoi controllare, bloccare o cancellare i cookie tramite le
                  impostazioni del browser. Il blocco degli strumenti tecnici
                  essenziali può compromettere il caricamento o alcune funzioni
                  di sicurezza del sito.
                </p>
              </div>
            </section>

            <section className="legal-section" id="contatti">
              <span>05</span>
              <div>
                <h2>Contatti e approfondimenti</h2>
                <p>
                  Per domande sull’uso dei cookie puoi scrivere a{" "}
                  <a href="mailto:orsiniphotograph@gmail.com">
                    orsiniphotograph@gmail.com
                  </a>{" "}
                  oppure utilizzare il{" "}
                  <Link href="/brochure#contatti">modulo del sito</Link>.
                </p>
                <div className="legal-links">
                  <a
                    href="https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Linee guida cookie del Garante <span className="arrow-glyph" aria-hidden="true">↗︎</span>
                  </a>
                </div>
              </div>
            </section>

            <section className="legal-section legal-section--last">
              <span>06</span>
              <div>
                <h2>Aggiornamenti</h2>
                <p>
                  La policy viene aggiornata quando cambiano le funzionalità del
                  sito o gli strumenti tecnici utilizzati. La data in alto indica
                  la versione più recente.
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
