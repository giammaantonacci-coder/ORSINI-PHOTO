import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <img src="/logo.png" alt="" />
        <p>
          Riccardo Orsini
          <span>Photography</span>
        </p>
      </div>
      <div className="site-footer__nav">
        <p className="footer-label">Navigate</p>
        <Link href="/">Home</Link>
        <Link href="/chi-sono">Chi sono</Link>
        <Link href="/progetti">Progetti</Link>
        <Link href="/brochure">Brochure</Link>
      </div>
      <div className="site-footer__contact">
        <p className="footer-label">Start something</p>
        <p>Disponibile in Italia e dove serve la storia.</p>
        <a className="footer-email" href="mailto:orsiniphotograph@gmail.com">
          orsiniphotograph@gmail.com
        </a>
        <Link className="text-link text-link--light" href="/brochure#contatti">
          Raccontami la tua idea <span className="arrow-glyph" aria-hidden="true">↗︎</span>
        </Link>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Riccardo Orsini</span>
        <div className="site-footer__legal">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/cookie-policy">Cookie policy</Link>
        </div>
        <span>Made by Gianmarco Antonacci for real stories</span>
      </div>
    </footer>
  );
}
