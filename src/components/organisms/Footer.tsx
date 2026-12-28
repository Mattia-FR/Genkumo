import { CONTACT_EMAIL } from "../../data/identity";
import { useModal } from "../../hooks/useModal";
import LegalNotice, { LEGAL_NOTICE_TITLE_ID } from "./LegalNotice";
import "./Footer.css";

type FooterProps = {
  onPrivacy: () => void;
};

function Footer({ onPrivacy }: FooterProps) {
  const { open, modal } = useModal();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__logo">
            <span className="footer__logo-text">Genkumo</span>
            <span className="footer__logo-kanji">幻雲</span>
          </p>
          <p className="footer__email">{CONTACT_EMAIL}</p>
        </div>
        <div className="footer__links">
          <button type="button" className="footer__legal" onClick={open}>
            Mentions légales
          </button>
          <button type="button" className="footer__legal" onClick={onPrivacy}>
            Politique de confidentialité
          </button>
        </div>
      </div>
      {modal(<LegalNotice />, LEGAL_NOTICE_TITLE_ID)}
    </footer>
  );
}

export default Footer;
