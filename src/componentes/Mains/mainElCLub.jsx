import './main.css';
import { Link } from "react-router-dom";
import mainHistoria from '../imagenes/fotoHistoriaAsideCuatro.jpg';
import mainAutoridades from '../imagenes/main.webp';
import port from '../imagenes/fotoHistoriaAsideTres.webp';
const ITEMS = [
  { label: 'Historia',     img: mainHistoria,     to: '/historia' },
  { label: 'Autoridades',  img: mainAutoridades,  to: '/autoridades' },
];

function MainElClub() {
  return (
    <main>
      <section className="page-hero">
        <img src={port} className="page-hero__img" alt="" />
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="page-hero__title">El Club</h1>
        </div>
      </section>
      <div className="main-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
        {ITEMS.map(({ label, img, to }) => (
          <Link key={to} to={to} className="main-card">
            <img src={img} alt={label} loading="lazy" />
            <span className="main-card__label">{label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default MainElClub;
