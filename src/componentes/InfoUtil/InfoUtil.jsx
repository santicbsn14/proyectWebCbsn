import React, { useState } from "react";
import "./infoUtil.css";

const HORARIOS_SEDE = [
  { dia: 'Lunes a Jueves', horario: '08:00 a 00:00 hs' },
  { dia: 'Viernes y Sábado', horario: '08:00 a 02:00 hs' },
  { dia: 'Domingo', horario: '08:00 a 00:00 hs' },
];

const HORARIOS_CAMPING = [
  { dia: 'Lunes a Viernes', horario: '14:00 a 22:00 hs' },
  { dia: 'Sábado y Domingo', horario: '11:00 a 22:00 hs' },
  { dia: 'Verano (todas)', horario: '10:00 a 00:00 hs' },
];

const HORARIOS_SECRETARIA = [
  { dia: 'Lunes a Viernes', horario: '08:00 a 20:00 hs' },
  { dia: 'Sábado', horario: '08:30 a 12:30 hs' },
  { dia: 'Domingo', horario: 'Cerrado' },
];

const HORARIOS_SECRETARIA_ESC = [
  { dia: 'Lunes a Viernes', horario: '08:00 a 16:00 hs' },
  { dia: 'Sábado y Domingo', horario: 'Cerrado' },
];

const CUOTAS = [
  { tipo: 'Grupo Familiar', precio: '$117.900' },
  { tipo: 'Activo (+ 18 años)', precio: '$41.000' },
  { tipo: 'Cadete', precio: '$37.200' },
  { tipo: 'Infantil (3-5 años)', precio: '$33.000' },
  { tipo: 'Cuota Deportiva', precio: '$21.000' },
  { tipo: 'Cuota Tenis', precio: '$20.000' },
];

const EDADES = [
  { segmento: 'Infantil', detalle: '3 a 5 años' },
  { segmento: 'Menores', detalle: '6 a 17 años' },
  { segmento: 'Activo', detalle: 'Mayores de 18 años' },
  { segmento: 'Grupo Familiar', detalle: 'Pareja con hijos menores de edad' },
];

const PILETA = [
  { tipo: '2 veces / semana (con profe)', precio: '$28.000' },
  { tipo: '3 veces / semana (con profe)', precio: '$32.000' },
  { tipo: 'Equipo', precio: '$38.000' },
  { tipo: 'Pre equipo', precio: '$32.000' },
  { tipo: 'Master', precio: '$32.000' },
  { tipo: 'Aquagym', precio: '$32.000' },
];

const TEMPORADA = [
  { tipo: 'Grupo Familiar', contado: '$660.000', cuotas: '6 x $136.400', total: '$818.400' },
  { tipo: 'Activo',         contado: '$298.000', cuotas: '6 x $61.600',  total: '$369.600' },
  { tipo: 'Menor',          contado: '$164.000', cuotas: '6 x $34.000',  total: '$204.000' },
  { tipo: 'Deportista (13-25 años)', contado: '$80.000', cuotas: '—', total: '—' },
];

const SECTIONS = [
  { id: 'horarios',  label: '🕐 Horarios' },
  { id: 'cuotas',   label: '💳 Cuotas' },
  { id: 'asociarse',label: '✅ Asociarse' },
  { id: 'pileta',   label: '🏊 Pileta' },
  { id: 'temporada',label: '☀️ Temporada' },
  { id: 'app',      label: '📱 App' },
  { id: 'contacto', label: '📞 Contacto' },
];

function HorarioTable({ rows }) {
  return (
    <div className="iu-table">
      {rows.map((r, i) => (
        <div key={i} className="iu-table__row">
          <span className="iu-table__dia">{r.dia}</span>
          <span className="iu-table__hora">{r.horario}</span>
        </div>
      ))}
    </div>
  );
}

export default function InfoUtil() {
  const [active, setActive] = useState('horarios');

  return (
    <main className="iu-page">
      <div className="iu-hero">
        <span className="section-label">Club Belgrano San Nicolás</span>
        <h1 className="iu-hero__title">Info Útil</h1>
        <p className="iu-hero__sub">Todo lo que necesitás saber del club en un solo lugar</p>
      </div>

      <div className="iu-pills-wrap">
        <div className="iu-pills">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={`iu-pill ${active === s.id ? 'active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="iu-content">

        {active === 'horarios' && (
          <div className="iu-section">
            <div className="iu-card">
              <h3 className="iu-card__title">📍 Sede Pellegrini</h3>
              <HorarioTable rows={HORARIOS_SEDE} />
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏕️ Camping</h3>
              <HorarioTable rows={HORARIOS_CAMPING} />
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🗂️ Secretaría General</h3>
              <HorarioTable rows={HORARIOS_SECRETARIA} />
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏫 Secretaría Escuelas</h3>
              <HorarioTable rows={HORARIOS_SECRETARIA_ESC} />
            </div>
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">📺 Streaming</h3>
              <p className="iu-card__text">Todos los miércoles a las <strong>18:00 hs</strong> — en vivo desde la Sede.</p>
            </div>
          </div>
        )}

        {active === 'cuotas' && (
          <div className="iu-section">
            <div className="iu-card">
              <h3 className="iu-card__title">💳 Valor de Cuotas</h3>
              <div className="iu-table">
                {CUOTAS.map((c, i) => (
                  <div key={i} className="iu-table__row">
                    <span className="iu-table__dia">{c.tipo}</span>
                    <span className="iu-table__hora iu-price">{c.precio}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">👥 Edades por segmento</h3>
              <div className="iu-table">
                {EDADES.map((e, i) => (
                  <div key={i} className="iu-table__row">
                    <span className="iu-table__dia">{e.segmento}</span>
                    <span className="iu-table__hora">{e.detalle}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">🎂 Cumpleaños y quinchos</h3>
              <p className="iu-card__text">
                Listado por app para ambas sedes.<br />
                <strong>Mayores (+18):</strong> $5.000 · <strong>Cadetes (14-17):</strong> $3.000 · <strong>Niños hasta 13:</strong> Gratis
              </p>
              <p className="iu-card__text" style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--gray-500)' }}>
                Sede: solo en verano, quinchos de atrás, sin inflables. Camping: cualquier espacio, inflables permitidos.
              </p>
            </div>
          </div>
        )}

        {active === 'asociarse' && (
          <div className="iu-section">
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">✅ ¿Cómo asociarse?</h3>
              <p className="iu-card__text">
                Para hacerte socio del Club Belgrano solo tenés que acercarte a <strong>Secretaría</strong>, completar un formulario y listo. Es un trámite personal y se hace directamente en el club.
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏠 Beneficios — Sede Pellegrini</h3>
              <ul className="iu-list">
                <li>Vestuarios con duchas</li>
                <li>3 quinchos equipados</li>
                <li>Cantina</li>
                <li>Infraestructura deportiva completa</li>
                <li>Parrillas</li>
              </ul>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏕️ Beneficios — Camping</h3>
              <ul className="iu-list">
                <li>Vestuarios con duchas</li>
                <li>2 quinchos cerrados + 1 galería</li>
                <li>La Casona</li>
                <li>Juegos infantiles</li>
                <li>Cantina</li>
                <li>Parrillas</li>
                <li>Infraestructura deportiva</li>
              </ul>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">ℹ️ Bajas</h3>
              <p className="iu-card__text">
                Si querés darte de baja, contactate con secretaría. Si volvés antes de los 2 años, se aplica una multa según política del club.
              </p>
            </div>
          </div>
        )}

        {active === 'pileta' && (
          <div className="iu-section">
            <div className="iu-card">
              <h3 className="iu-card__title">🏊 Valores de Pileta</h3>
              <div className="iu-table">
                {PILETA.map((p, i) => (
                  <div key={i} className="iu-table__row">
                    <span className="iu-table__dia">{p.tipo}</span>
                    <span className="iu-table__hora iu-price">{p.precio}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card iu-card--highlight">
              <p className="iu-card__text">Para horarios completos de natación consultá en secretaría o escribinos por WhatsApp.</p>
            </div>
          </div>
        )}

        {active === 'temporada' && (
          <div className="iu-section">
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">☀️ Temporada Verano 2026/2027</h3>
              <p className="iu-card__text">
                Pileta del Club de Campo — RN9 KM 234.<br />
                <strong>Preventa hasta el 31 de julio.</strong>
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">💰 Valores por categoría</h3>
              <div className="iu-temporada-table">
                <div className="iu-temporada-header">
                  <span>Categoría</span>
                  <span>Contado</span>
                  <span>6 cuotas</span>
                  <span>Tot. fin.</span>
                </div>
                {TEMPORADA.map((p, i) => (
                  <div key={i} className="iu-temporada-row">
                    <span className="iu-temporada-tipo">{p.tipo}</span>
                    <span className="iu-price">{p.contado}</span>
                    <span>{p.cuotas}</span>
                    <span>{p.total}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">💳 Modalidad de pago</h3>
              <p className="iu-card__text">
                <strong>Financiado:</strong> efectivo, débito automático en tarjeta o en cuenta.<br />
                <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>La primera cuota se abona solo en efectivo.</span>
              </p>
            </div>
          </div>
        )}

        {active === 'app' && (
          <div className="iu-section">
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">📱 App del Club</h3>
              <p className="iu-card__text">
                Bajá la app <strong>Simple Solutions</strong> desde Play Store o App Store.
              </p>
              <p className="iu-card__text" style={{ marginTop: '0.75rem' }}>
                Para obtener tu usuario y contraseña completá el formulario en la app. Te van a pedir el <strong>número de socio</strong>, que podés solicitar en secretaría o por WhatsApp.
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">¿Qué podés hacer desde la app?</h3>
              <ul className="iu-list">
                <li>Reservar quinchos</li>
                <li>Ver tu estado de cuenta</li>
                <li>Consultar actividades</li>
                <li>Gestionar tu membresía</li>
              </ul>
            </div>
          </div>
        )}

        {active === 'contacto' && (
          <div className="iu-section">
            <div className="iu-card">
              <h3 className="iu-card__title">📞 Contacto</h3>
              <div className="iu-table">
                <div className="iu-table__row">
                  <span className="iu-table__dia">WhatsApp</span>
                  <a href="https://api.whatsapp.com/send?phone=%2B543364322466" className="iu-table__hora iu-link" target="_blank" rel="noopener noreferrer">3364 32-2466</a>
                </div>
                <div className="iu-table__row">
                  <span className="iu-table__dia">Web</span>
                  <a href="https://clubbelgrano.com.ar" className="iu-table__hora iu-link" target="_blank" rel="noopener noreferrer">clubbelgrano.com.ar</a>
                </div>
                <div className="iu-table__row">
                  <span className="iu-table__dia">Instagram</span>
                  <a href="https://www.instagram.com/cbsnoficial/" className="iu-table__hora iu-link" target="_blank" rel="noopener noreferrer">@cbsnoficial</a>
                </div>
                <div className="iu-table__row">
                  <span className="iu-table__dia">TikTok</span>
                  <span className="iu-table__hora">@cbsnoficial</span>
                </div>
              </div>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">📍 Dónde estamos</h3>
              <div className="iu-table">
                <div className="iu-table__row">
                  <span className="iu-table__dia">Sede</span>
                  <span className="iu-table__hora">Pellegrini 476</span>
                </div>
                <div className="iu-table__row">
                  <span className="iu-table__dia">Camping</span>
                  <span className="iu-table__hora">RN9 KM 234</span>
                </div>
                <div className="iu-table__row">
                  <span className="iu-table__dia">Sede Morteo</span>
                  <span className="iu-table__hora">Av. Morteo 20</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
