import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";

const services = [
  {
    number: "01",
    title: "Matrimoni",
    copy: "Il giorno com’è davvero: elegante, vivo, irripetibile.",
    image: "/images/wedding-look.webp",
    alt: "Sposa che guarda verso l’obiettivo durante il matrimonio",
  },
  {
    number: "02",
    title: "Brand & fashion",
    copy: "Campagne con carattere, costruite intorno all’identità.",
    image: "/images/brand-portrait.webp",
    alt: "Ritratto editoriale per il progetto moda Radici",
  },
  {
    number: "03",
    title: "People",
    copy: "Ritratti diretti, curati e mai ingessati.",
    image: "/images/portrait-bw.webp",
    alt: "Ritratto in bianco e nero con styling editoriale",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="home-hero">
          <img
            className="home-hero__image"
            src="/images/wedding-ceremony.webp"
            alt="Cerimonia di matrimonio all’aperto a Villa Rocca"
          />
          <div className="home-hero__shade" />
          <div className="home-hero__content">
            <p className="eyebrow eyebrow--light">
              Fotografia di matrimonio, moda e ritratto
            </p>
            <h1 className="hero-title">
              Immagini
              <br />
              che restano
              <br />
              <em>addosso.</em>
            </h1>
            <Link className="circle-cta" href="/progetti" aria-label="Esplora i progetti">
              <span>Esplora</span>
              <span className="arrow-glyph" aria-hidden="true">↘︎</span>
            </Link>
          </div>
          <div className="home-hero__meta">
            <span>Riccardo Orsini</span>
            <span>Italia · Worldwide</span>
            <span>Scroll to feel <span className="arrow-glyph" aria-hidden="true">↓︎</span></span>
          </div>
        </section>

        <section className="manifesto section-pad">
          <p className="section-index">00 / Manifesto</p>
          <div>
            <h2 className="display-title">
              La presenza,
              <br />
              <em>non la posa.</em>
            </h2>
            <div className="manifesto__copy">
              <p>
                Cerco il gesto preciso, l’energia tra due persone, il dettaglio
                che rende un’immagine impossibile da confondere con un’altra.
              </p>
              <Link className="text-link" href="/chi-sono">
                Il mio approccio <span className="arrow-glyph" aria-hidden="true">↗︎</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="service-grid" aria-label="Ambiti fotografici">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <img src={service.image} alt={service.alt} loading="lazy" />
              <div className="service-card__veil" />
              <span className="service-card__number">{service.number}</span>
              <div className="service-card__content">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="feature-story section-pad">
          <div className="feature-story__image feature-story__image--main">
            <img
              src="/images/brand-cast.webp"
              alt="Cast della campagna Radici in una campagna italiana"
              loading="lazy"
            />
          </div>
          <div className="feature-story__content">
            <p className="section-index">Selected project / Radici</p>
            <h2>
              Un racconto
              <br />
              <em>da indossare.</em>
            </h2>
            <p>
              Una campagna fashion costruita tra terra, movimento e materia.
              Direzione visiva pulita, attitudine decisa.
            </p>
            <Link className="text-link text-link--light" href="/progetti#radici">
              Guarda il progetto <span className="arrow-glyph" aria-hidden="true">↗︎</span>
            </Link>
          </div>
          <div className="feature-story__image feature-story__image--detail">
            <img
              src="/images/brand-horse.webp"
              alt="Dettaglio del capo Radici durante lo shooting a cavallo"
              loading="lazy"
            />
          </div>
        </section>

        <section className="home-gallery section-pad">
          <div className="home-gallery__head">
            <p className="section-index">03 / In frame</p>
            <h2 className="display-title">
              Tre mondi.
              <br />
              <em>Una firma.</em>
            </h2>
          </div>
          <div className="home-gallery__grid">
            <figure className="shot shot--a">
              <img src="/images/wedding-laugh.webp" alt="Sposi che ridono insieme" loading="lazy" />
              <figcaption>Wedding / Villa Rocca</figcaption>
            </figure>
            <figure className="shot shot--b">
              <img src="/images/portrait-orange.webp" alt="Ritratto editoriale in luce arancione" loading="lazy" />
              <figcaption>People / Cristina</figcaption>
            </figure>
            <figure className="shot shot--c">
              <img src="/images/brand-flatlay.webp" alt="Still life di capi del brand Radici" loading="lazy" />
              <figcaption>Brand / Radici</figcaption>
            </figure>
          </div>
        </section>

        <section className="closing-cta">
          <div>
            <p className="eyebrow eyebrow--light">Hai una storia da raccontare?</p>
            <h2>
              Facciamola
              <br />
              <em>succedere.</em>
            </h2>
          </div>
          <Link className="outline-cta" href="/brochure#contatti">
            Prenota un incontro <span className="arrow-glyph" aria-hidden="true">↗︎</span>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
