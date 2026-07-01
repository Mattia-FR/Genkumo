import "./Footer.css";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const footerLinks: FooterLink[] = [
  { label: "Mentions légales", href: "#" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__logo">
          <span className="footer__logo-text">Genkumo</span>
          <span className="footer__logo-kanji">現雲</span>
        </p>
        <nav className="footer__nav" aria-label="Liens du pied de page">
          <ul className="footer__nav-list">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  className="footer__nav-link"
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
