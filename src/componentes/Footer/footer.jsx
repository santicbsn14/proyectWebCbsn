import React from "react";
import './footer.css';
import escudoyletra from '../imagenes/escudo_y_letra.webp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faYoutube, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <footer className="cbsn-footer">
      <div className="cbsn-footer__main">

        {/* Brand */}
        <div className="cbsn-footer__brand">
          <img src={escudoyletra} alt="Club Belgrano San Nicolás" />
          <p>Club social, deportivo y educativo de San Nicolás de los Arroyos, fundado el 30 de mayo de 1927.</p>
        </div>

        {/* Contacto */}
        <div className="cbsn-footer__col">
          <h5>Contacto</h5>
          <address>
            <span>San Nicolás de los Arroyos, Buenos Aires</span>
            <span>Carlos Pellegrini 476</span>
            <span>Club de Campo: Km 234, RN9</span>
            <span>Sede Morteo: Av. Morteo 20</span>
            <span>Tel: 0336 445-4540</span>
            <a href="https://goo.gl/maps/bjsvYhEcEAZkEGgr6" target="_blank" rel="noopener noreferrer">
              Ver en el mapa →
            </a>
          </address>
        </div>

        {/* Redes */}
        <div className="cbsn-footer__col">
          <h5>Redes sociales</h5>
          <div className="cbsn-footer__socials">
            <a className="cbsn-footer__social" href="https://api.whatsapp.com/send?phone=%2B543364322466" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>
            <a className="cbsn-footer__social" href="https://www.facebook.com/CBSNoficial" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a className="cbsn-footer__social" href="https://www.youtube.com/@cbsnbelgranosannicolas6722" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FontAwesomeIcon icon={faYoutube} />
            </a>
            <a className="cbsn-footer__social" href="https://www.instagram.com/cbsnoficial/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>

      </div>

      <div className="cbsn-footer__bottom">
        <span><strong>Club Belgrano San Nicolás</strong> © {new Date().getFullYear()}</span>
       <a href="https://santiago-viale-web.vercel.app/" target="_blank" rel="noopener noreferrer">
          <span>Diseño y desarrollo — Santiago Viale</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
