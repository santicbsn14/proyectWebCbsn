import React from "react";
import "./nutricion.css";
import "../Instalaciones/instalaciones.css";
import nutricionPort from "../imagenes/nutricion.webp";
import nutricionDos from "../imagenes/nutricionDos.webp";
import nutricionTres from "../imagenes/NutricionTres.webp";

const PRE_ENTRENO = [
  {
    tiempo: "30 min",
    titulo: "Energía rápida",
    color: "verde",
    items: [
      "Frutas de estación sin cáscara",
      "Dulce de batata o membrillo",
      "Tostada de pan blanco con mermelada",
    ],
  },
  {
    tiempo: "60 min",
    titulo: "Energía completa",
    color: "amarillo",
    items: [
      "Frutas de estación con cáscara",
      "Huevo duro o revuelto",
      "Barra de cereal o barra proteica",
    ],
  },
  {
    tiempo: "90 min",
    titulo: "Merienda",
    color: "naranja",
    items: [
      "Lácteos",
      "Pan integral y preparaciones caseras integrales",
      "Avena",
    ],
  },
  {
    tiempo: "120 min",
    titulo: "Merienda power 💪",
    color: "rojo",
    items: [
      "Tostadas con palta y huevo",
      "Frutos secos",
      "Yogur natural con fruta",
    ],
  },
];

const EVITAR = [
  "Fiambres",
  "Snacks",
  "Golosinas",
  "Chocolates",
  "Alimentos fritos",
  "Gaseosas",
];

export default function Nutricion() {
  return (
    <main className="inst-page">

      {/* Hero */}
      <section className="inst-hero">
        <img src={nutricionPort} alt="Área de Nutrición" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Área de Salud</span>
          <h1 className="inst-hero__title">Nutrición</h1>
        </div>
      </section>

      {/* Body */}
      <div className="inst-body">

        {/* Columna izquierda — profesional + fotos + contacto */}
        <div className="inst-gallery">

          {/* Profesional */}
          <div className="nutr-profesional">
            <div className="nutr-prof-info">
              <span className="section-label">Profesional</span>
              <h3 className="nutr-prof-nombre">Lic. Sofía Cappa</h3>
              <p className="nutr-prof-desc">
                Licenciada en Nutrición especializada en nutrición deportiva. Trabaja con deportistas de todas las categorías del club, acompañando su rendimiento y desarrollo desde la alimentación.
              </p>
            </div>
          </div>

          {/* Horarios */}
          <div className="nutr-horarios">
            <h4 className="nutr-block-title">Horarios de atención</h4>
            <div className="iu-table">
              <div className="iu-table__row">
                <span className="iu-table__dia">Lunes</span>
                <span className="iu-table__hora">09:00 a 12:00 hs</span>
              </div>
              <div className="iu-table__row">
                <span className="iu-table__dia">Lunes</span>
                <span className="iu-table__hora">16:00 a 19:00 hs</span>
              </div>
            </div>
            <a
              href="https://api.whatsapp.com/send?phone=%2B543364277875&text=Hola%20Sof%C3%ADa%2C%20quiero%20sacar%20un%20turno%20de%20nutrici%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cbsn nutr-wa-btn"
            >
              📲 Turnos por WhatsApp
            </a>
          </div>

          {/* Fotos */}
          <div className="inst-fotos">
            <div className="inst-foto-item">
              <img src={nutricionDos} alt="Evaluación nutricional" loading="lazy" />
              <p>Evaluación y seguimiento nutricional con deportistas del club.</p>
            </div>
            <div className="inst-foto-item">
              <img src={nutricionTres} alt="Trabajo con categorías" loading="lazy" />
              <p>Trabajo con las categorías formativas.</p>
            </div>
          </div>

        </div>

        {/* Columna derecha — guía pre-entrenamiento */}
        <div className="nutr-guia">
          <span className="section-label">Consejo semanal</span>
          <h4 className="nutr-block-title">¿Qué comemos<br />pre-entrenamiento?</h4>
          <p className="nutr-guia-sub">
            Depende del tiempo que tengas antes de entrenar. Elegí tu opción:
          </p>

          <div className="nutr-cards">
            {PRE_ENTRENO.map((item) => (
              <div key={item.tiempo} className={`nutr-card nutr-card--${item.color}`}>
                <div className="nutr-card__header">
                  <span className="nutr-card__tiempo">{item.tiempo}</span>
                  <span className="nutr-card__titulo">{item.titulo}</span>
                </div>
                <ul className="nutr-card__lista">
                  {item.items.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Evitar */}
          <div className="nutr-evitar">
            <h5 className="nutr-evitar__title">🚫 Evitar antes de entrenar</h5>
            <div className="nutr-evitar__grid">
              {EVITAR.map((e, i) => (
                <span key={i} className="nutr-evitar__item">{e}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
