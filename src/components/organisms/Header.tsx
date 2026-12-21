import logoImage from "../../assets/images/logo.webp";
import { useNavbar } from "../../hooks/useNavbar";
import "./Header.css";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Méthode", href: "#methode" },
  { label: "À propos", href: "#about" },
];

type HeaderProps = {
  onContact: () => void;
};

function Header({ onContact }: HeaderProps) {
  const isVisible = useNavbar();

  return (
    <header
      className={`header ${isVisible ? "header--visible" : "header--hidden"}`}
    >
      <div className="container header__inner">
        <a className="header__logo" href="/">
          <img
            className="header__logo-image"
            src={logoImage}
            alt=""
            width={1254}
            height={1254}
            aria-hidden="true"
          />
          <span className="header__logo-text">Genkumo</span>
        </a>

        <nav className="header__nav" aria-label="Navigation principale">
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="header__nav-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button className="header__cta" type="button" onClick={onContact}>
          Parler de mon projet
        </button>
      </div>
    </header>
  );
}

export default Header;
