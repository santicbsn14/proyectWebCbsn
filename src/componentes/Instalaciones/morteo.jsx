import React from "react";
import '../Instalaciones/instalaciones.css';
import morteoPort from '../imagenes/morteo-port.webp';
import morteoUno from '../imagenes/morteouno.webp';
import morteoDos from '../imagenes/morteodos.webp';
import morteoTres from '../imagenes/morteotres.webp';

const FOTOS = [
  { src: morteoTres, caption: 'Gran cantidad de mesas rodeadas de parrillas y canillas.' },
  { src: morteoDos, caption: 'Quincho abierto que funciona como patio de la cantina.' },
  { src: morteoUno, caption: null },
];

function Morteo() {
  return (
    <main className="inst-page">
      <section className="inst-hero">
        <img src={morteoPort} alt="Sede Morteo" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Instalaciones</span>
          <h1 className="inst-hero__title">Sede Morteo</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Espacios</h4>
          <p className="inst-intro">
            La Sede Morteo, ubicada en Av. Morteo 20, es otro de los espacios del club con instalaciones para actividades deportivas y sociales.
          </p>
          <div className="inst-fotos">
            {FOTOS.map((f, i) => (
              <div className="inst-foto-item" key={i}>
                <img src={f.src} alt={f.caption || `Foto ${i + 1}`} loading="lazy" />
                {f.caption && <p>{f.caption}</p>}
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: '1rem 0' }}>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.95rem' }}>
            Para más información sobre esta sede, contactate con la secretaría del club.
          </p>
          <a href="/contacto" className="btn-cbsn" style={{ display: 'inline-flex', marginTop: '1.5rem' }}>Ir a contacto</a>
        </div>
      </div>
    </main>
  );
}

export default Morteo;
