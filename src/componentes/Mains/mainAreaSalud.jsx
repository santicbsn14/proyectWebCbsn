import './main.css';
import { Link } from "react-router-dom";
import nutricionMain from '../imagenes/nutricion_main.webp';
import port from '../imagenes/nutricion_port.webp'
function MainAreaSalud() {
  return (
    <main>
      <section className="page-hero">
        <img src={port} className="page-hero__img" alt="" />
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="page-hero__title">Área de Salud</h1>
        </div>
      </section>
      <div className="main-grid">
        <Link to="/nutricion" className="main-card">
          <img src={nutricionMain} alt="Nutrición" loading="lazy" />
          <span className="main-card__label">Nutrición</span>
        </Link>
      </div>
    </main>
  );
}

export default MainAreaSalud;
