import './main.css';
import { Link } from "react-router-dom";
import jardinMain from '../imagenes/jardin_main.webp';
import primariaMain from '../imagenes/primaria_main.webp';
import secundariaMain from '../imagenes/secundaria_main.webp';
import port from '../imagenes/escuelas_main_port.webp'
const ESCUELAS = [
  { label: 'Jardín de Infantes', img: jardinMain,    to: '/jardin' },
  { label: 'Escuela Primaria',   img: primariaMain,  to: '/primaria' },
  { label: 'Escuela Secundaria', img: secundariaMain, to: '/secundaria' },
];

function MainEscuelas() {
  return (
    <main>
      <section className="page-hero">
        <img src={port} className="page-hero__img" alt="" />
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="page-hero__title">Escuelas</h1>
        </div>
      </section>
      <div className="main-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
        {ESCUELAS.map(({ label, img, to }) => (
          <Link key={to} to={to} className="main-card">
            <img src={img} alt={label} loading="lazy" />
            <span className="main-card__label">{label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default MainEscuelas;
