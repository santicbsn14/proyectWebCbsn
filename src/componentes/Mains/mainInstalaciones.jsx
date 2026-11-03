import './main.css';
import { Link } from "react-router-dom";
import campingMain from '../imagenes/port_instR.webp';
import pellegriniMain from '../imagenes/pellegrini_main.webp';
import morteoMain from '../imagenes/morteo_main.webp';
import port from '../imagenes/port_instR.webp'

const INSTALACIONES = [
  { label: 'Sede Pellegrini', img: pellegriniMain, to: '/sedePellegrini' },
  { label: 'Camping',         img: campingMain,    to: '/camping' },
  { label: 'Sede Morteo',     img: morteoMain,     to: '/morteo' },
];

function MainInstalaciones() {
  return (
    <main>
      <section className="page-hero">
        <img src={port} className="page-hero__img" alt="" />
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="page-hero__title">Instalaciones</h1>
        </div>
      </section>
      <div className="main-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
        {INSTALACIONES.map(({ label, img, to }) => (
          <Link key={to} to={to} className="main-card">
            <img src={img} alt={label} loading="lazy" />
            <span className="main-card__label">{label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default MainInstalaciones;
