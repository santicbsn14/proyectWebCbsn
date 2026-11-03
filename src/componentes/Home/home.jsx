import React from "react";
import './home.css';
import AgendaListContainer from "../Agenda/AgendaListContainer";
import videoSrc from '../imagenes/reelbel.mp4';
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="home__hero">
        <video
          className="home__hero-video"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="home__hero-overlay" />
        <div className="home__hero-content">
          <span className="section-label">Desde 1927 · San Nicolás de los Arroyos</span>
          <h1 className="home__hero-title">
            Club<br /><em>Belgrano</em><br />San Nicolás
          </h1>
          <p className="home__hero-sub">
            Deporte, educación y comunidad al servicio de los nicoleños.
          </p>
          <div className="home__hero-ctas">
            <Link to="/mainSports" className="btn-cbsn">Ver deportes</Link>
            <Link to="/contacto" className="btn-cbsn btn-cbsn-outline" style={{ color: 'var(--white)', borderColor: 'var(--white)' }}>Contacto</Link>
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section className="home__agenda">
        <div className="home__agenda-header">
          <div>
            <span className="section-label">Próximas fechas</span>
            <h2 className="section-title">Agenda<br />Deportiva</h2>
          </div>
          <Link to="/agenda">Ver toda la agenda →</Link>
        </div>
        <AgendaListContainer />
      </section>
    </main>
  );
}

export default Home;
