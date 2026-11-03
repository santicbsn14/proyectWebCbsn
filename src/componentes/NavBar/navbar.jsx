import React, { useState } from "react";
import escudoyletra from '../imagenes/escudo_y_letra.webp';
import "./navbar.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faYoutube, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'El Club', to: '/mainElCLub' },
  { label: 'Escuelas', to: '/mainEscuelas' },
  { label: 'Instalaciones', to: '/mainInstalaciones' },
  { label: 'Deportes', to: '/mainSports' },
  { label: 'Área de Salud', to: '/mainAreaSalud' },
  { label: 'Contacto', to: '/contacto' },
];

const SOCIALS = [
  { icon: faWhatsapp, href: 'https://api.whatsapp.com/send?phone=%2B543364322466&text=' },
  { icon: faFacebook, href: 'https://www.facebook.com/CBSNoficial' },
  { icon: faYoutube, href: 'https://www.youtube.com/@cbsnbelgranosannicolas6722' },
  { icon: faInstagram, href: 'https://www.instagram.com/cbsnoficial/' },
];

function NavBar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const val = e.target.querySelector('input').value.trim();
    if (val) navigate(`/newsRequests/${encodeURIComponent(val)}`);
    setOpen(false);
  };

  return (
    <>
      <header className="cbsn-navbar">
        <Link to="/" className="cbsn-navbar__logo-area">
          <img src={escudoyletra} className="cbsn-navbar__logo" alt="Club Belgrano San Nicolás" />
        </Link>

        <nav className="cbsn-navbar__nav">
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} className="cbsn-navbar__link">
              {label}
            </Link>
          ))}
        </nav>

        <div className="cbsn-navbar__right">
          <div className="cbsn-navbar__socials">
            {SOCIALS.map(({ icon, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="cbsn-navbar__social-link">
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>
          <form className="cbsn-navbar__search" onSubmit={handleSearch}>
            <input type="search" placeholder="Buscar..." aria-label="Buscar" />
            <button type="submit" aria-label="Buscar">
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </form>
        </div>

        {/* Hamburger */}
        <button
          className={`cbsn-navbar__hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </header>

      {/* Mobile drawer */}
      <div className={`cbsn-navbar__drawer ${open ? 'open' : ''}`}>
        {NAV_LINKS.map(({ label, to }) => (
          <Link key={to} to={to} className="cbsn-navbar__link" onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
        <form className="cbsn-navbar__search" onSubmit={handleSearch} style={{ marginTop: '1rem' }}>
          <input type="search" placeholder="Buscar novedades..." aria-label="Buscar" style={{ width: '100%' }} />
          <button type="submit" aria-label="Buscar"><FontAwesomeIcon icon={faSearch} /></button>
        </form>
      </div>
    </>
  );
}

export default NavBar;
