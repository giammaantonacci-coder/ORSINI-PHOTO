import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Informativa sul trattamento dei dati personali del sito Riccardo Orsini Photography.",
};

const sections = [
  { href: "#titolare", label: "Titolare" },
  { href: "#dati", label: "Dati trattati" },
  { href: "#finalita", label: "Finalità e basi giuridiche" },
  { href: "#conservazione", label: "Conservazione" },
  { href: "#destinatari", label: "Destinatari" },
  { href: "#diritti", label: "I tuoi diritti" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero">
          <p className="eyebrow">Legal / Privacy</p>
          <h1>
            Privacy
            <br />
            <em>policy.</em>
          </h1>
          <p>Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679.</p>
          <span>Aggiornata il 23 luglio 2026</span>
        </header>

        <div className="legal-layout section-pad">
          <aside className="legal-index" aria-label="Indice della privacy policy">
            <p className="section-index">Indice</p>
            <nav>
              {sections.map((section, index) => (
                <a href={section.href} key={section.href}>
                  <span>0{index + 1}</span>
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="legal-content">
            <section className="legal-section" id="titolare">
              <span>01</span>
              <div>
                <h2>Titolare del trattamento</h2>
                <p>
                  Il titolare del trattamento è <strong>Riccardo Orsini</strong>.
                  Per richieste relative ai dati personali puoi scrivere a{" "}
                  <a href="mailto:orsiniphotograph@gmail.com">
                    orsiniphotograph@gmail.com
                  </a>{" "}
                  oppure utilizzare il modulo disponibile nella pagina{" "}
                  <Link href="/brochure#contatti">Brochure</Link>, indicando
                  nell’oggetto del messaggio “Privacy”.
                </p>
              </div>
            </section>

            <section className="legal-section" id="dati">
              <span>02</span>
              <div>
                <h2>Dati trattati</h2>
                <p>Quando utilizzi il modulo di contatto possono essere raccolti:</p>
                <ul>
                  <li>nome e cognome, indirizzo email e numero di telefono facoltativo;</li>
                  <li>tipologia del progetto, data indicativa e luogo;</li>
                  <li>contenuto del messaggio e data di invio della richiesta;</li>
                  <li>dati tecnici strettamente necessari al funzionamento e alla sicurezza del sito.</li>
                </ul>
                <p>
                  Non vengono richiesti dati appartenenti a categorie particolari.
                  Ti invitiamo a non inserirli liberamente nel messaggio.
                </p>
              </div>
            </section>

            <section className="legal-section" id="finalita">
              <span>03</span>
              <div>
                <h2>Finalità e basi giuridiche</h2>
                <p>I dati sono trattati esclusivamente per:</p>
                <ul>
                  <li>
                    rispondere alle richieste, organizzare un appuntamento e
                    predisporre un eventuale preventivo, sulla base di misure
                    precontrattuali richieste dall’interessato;
                  </li>
                  <li>
                    garantire il funzionamento e la sicurezza del sito, sulla
                    base del legittimo interesse del titolare;
                  </li>
                  <li>
                    adempiere a obblighi di legge o tutelare eventuali diritti.
                  </li>
                </ul>
                <p>
                  I dati inviati dal form non vengono utilizzati per newsletter,
                  profilazione o comunicazioni promozionali non richieste.
                </p>
              </div>
            </section>

            <section className="legal-section" id="conservazione">
              <span>04</span>
              <div>
                <h2>Conservazione</h2>
                <p>
                  Le richieste di contatto vengono conservate per il tempo
                  necessario a gestire la conversazione e, in assenza di un
                  rapporto professionale, non oltre 24 mesi dall’ultimo contatto.
                  Se nasce un incarico, i dati necessari vengono conservati per
                  i periodi previsti dagli obblighi contrattuali, fiscali e legali.
                </p>
                <p>
                  Il servizio utilizzato per inoltrare la richiesta alla casella
                  email del titolare dichiara di conservare una copia delle
                  comunicazioni per un massimo di 30 giorni.
                </p>
              </div>
            </section>

            <section className="legal-section" id="destinatari">
              <span>05</span>
              <div>
                <h2>Destinatari e trasferimenti</h2>
                <p>
                  I dati possono essere trattati da fornitori tecnici necessari
                  all’hosting, al database e alla sicurezza del sito, nei limiti
                  delle funzioni loro affidate. Non vengono venduti né diffusi.
                </p>
                <p>
                  L’inoltro delle richieste via email è gestito da{" "}
                  <a
                    href="https://formsubmit.co/privacy.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    FormSubmit, servizio di Devro LABS
                  </a>.
                </p>
                <p>
                  Qualora un fornitore tratti dati al di fuori dello Spazio
                  Economico Europeo, il trasferimento avviene tramite uno degli
                  strumenti e delle garanzie previsti dal GDPR.
                </p>
              </div>
            </section>

            <section className="legal-section" id="diritti">
              <span>06</span>
              <div>
                <h2>I tuoi diritti</h2>
                <p>
                  Puoi chiedere accesso, rettifica, cancellazione, limitazione,
                  portabilità e opporti al trattamento nei casi previsti dagli
                  articoli 15–22 del GDPR. Puoi inoltre proporre reclamo al
                  Garante per la protezione dei dati personali.
                </p>
                <div className="legal-links">
                  <a
                    href="https://www.garanteprivacy.it/i-miei-diritti"
                    target="_blank"
                    rel="noreferrer"
                  >
                    I diritti sul sito del Garante <span className="arrow-glyph" aria-hidden="true">↗︎</span>
                  </a>
                  <a
                    href="https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R0679"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Regolamento UE 2016/679 <span className="arrow-glyph" aria-hidden="true">↗︎</span>
                  </a>
                </div>
              </div>
            </section>

            <section className="legal-section legal-section--last">
              <span>07</span>
              <div>
                <h2>Aggiornamenti</h2>
                <p>
                  Questa informativa può essere aggiornata per riflettere
                  modifiche normative o tecniche. La data riportata in alto
                  indica la versione più recente.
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
