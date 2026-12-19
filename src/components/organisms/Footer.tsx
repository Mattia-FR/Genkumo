import { useModal } from "../../hooks/useModal";
import LegalNotice, { LEGAL_NOTICE_TITLE_ID } from "./LegalNotice";
import "./Footer.css";

function Footer() {
  const { open, modal } = useModal();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__logo">
          <span className="footer__logo-text">Genkumo</span>
          <span className="footer__logo-kanji">幻雲</span>
        </p>
        <button type="button" className="footer__legal" onClick={open}>
          Mentions légales
        </button>
      </div>
      {modal(<LegalNotice />, LEGAL_NOTICE_TITLE_ID)}
    </footer>
  );
}

export default Footer;
