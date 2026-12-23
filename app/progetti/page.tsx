import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Progetti",
  description: "Matrimoni, campagne fashion e ritratti selezionati da Riccardo Orsini.",
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main className="projects-page">
        <section className="projects-hero page-top">
          <p className="eyebrow">Selected work / 2024—2026</p>
          <h1>Storie con un <em>punto di vista.</em></h1>
          <div className="projects-hero__index">
            <a href="#villa-rocca"><span>01</span> Villa Rocca</a>
            <a href="#radici"><span>02</span> Radici</a>
            <a href="#cristina"><span>03</span> Cristina</a>
          </div>
        </section>

        <article className="project-block project-block--light" id="villa-rocca">
          <header className="project-block__header">
            <div><span>01</span><p>Wedding / Villa Rocca</p></div>
            <h2>Milena &amp; Matteo</h2>
            <p>Una giornata di luce netta, gesti piccoli e un’eleganza che non ha bisogno di essere spiegata.</p>
          </header>
          <div className="project-mosaic project-mosaic--wedding">
            <img className="mosaic-a" src="/images/wedding-couple.webp" alt="Coppia di sposi a Villa Rocca" />
            <img className="mosaic-b" src="/images/wedding-table.webp" alt="Dettagli della tavola del matrimonio" loading="lazy" />
            <img className="mosaic-c" src="/images/wedding-bride.webp" alt="Ritratto della sposa" loading="lazy" />
            <img className="mosaic-d" src="/images/wedding-couple-bw.webp" alt="Sposi in bianco e nero" loading="lazy" />
            <img className="mosaic-e" src="/images/wedding-details.webp" alt="Dettagli della torta nuziale" loading="lazy" />
          </div>
        </article>

        <article className="project-block project-block--dark" id="radici">
          <header className="project-block__header">
            <div><span>02</span><p>Brand campaign / Radici</p></div>
            <h2>Terra. Corpo. Identità.</h2>
            <p>Una campagna che porta il prodotto fuori dallo studio e lo mette in relazione con il paesaggio.</p>
          </header>
          <div className="project-mosaic project-mosaic--brand">
            <img className="mosaic-a" src="/images/brand-motion.webp" alt="Ritratto in movimento per Radici" loading="lazy" />
            <img className="mosaic-b" src="/images/brand-truck.webp" alt="Cast Radici vicino a un fuoristrada" loading="lazy" />
            <img className="mosaic-c" src="/images/brand-woman.webp" alt="Ritratto outdoor per Radici" loading="lazy" />
            <img className="mosaic-d" src="/images/brand-still-life.webp" alt="Still life dei capi Radici" loading="lazy" />
            <img className="mosaic-e" src="/images/brand-studio.webp" alt="Styling in studio per Radici" loading="lazy" />
          </div>
        </article>

        <article className="project-block project-block--paper" id="cristina">
          <header className="project-block__header">
            <div><span>03</span><p>Personal editorial / Cristina</p></div>
            <h2>Attitudine in luce.</h2>
            <p>Un ritratto personale diventa editoriale: geometrie, styling e presenza costruiscono un’identità visiva.</p>
          </header>
          <div className="project-mosaic project-mosaic--portrait">
            <img className="mosaic-a" src="/images/portrait-angle.webp" alt="Ritratto dall’alto" loading="lazy" />
            <img className="mosaic-b" src="/images/portrait-recline.webp" alt="Ritratto editoriale disteso" loading="lazy" />
            <img className="mosaic-c" src="/images/portrait-detail.webp" alt="Primo piano con styling editoriale" loading="lazy" />
            <img className="mosaic-d" src="/images/portrait-float.webp" alt="Composizione ritratto sospesa" loading="lazy" />
            <img className="mosaic-e" src="/images/portrait-shoes.webp" alt="Ritratto fashion con scarpe" loading="lazy" />
          </div>
        </article>

        <section className="project-cta">
          <p className="eyebrow eyebrow--light">Il prossimo progetto</p>
          <h2>Potrebbe essere <em>il tuo.</em></h2>
          <Link className="outline-cta" href="/brochure#contatti">
            Costruiamolo insieme <span className="arrow-glyph" aria-hidden="true">↗︎</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
