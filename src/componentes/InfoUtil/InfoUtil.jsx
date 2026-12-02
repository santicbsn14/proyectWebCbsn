import React, { useState } from "react";
import "./infoUtil.css";

const WHATSAPP = '+54 9 3364 32-2466';

const HORARIOS_SEDE = [
  { dia: 'Lunes a Jueves', horario: '08:00 a 00:00 hs' },
  { dia: 'Viernes y Sábado', horario: '08:00 a 02:00 hs' },
  { dia: 'Domingo', horario: '08:00 a 00:00 hs' },
];

const HORARIOS_CAMPING = [
  { dia: 'Domingo a Jueves', horario: '10:00 a 00:00 hs' },
  { dia: 'Viernes', horario: '10:00 a 01:00 hs' },
  { dia: 'Sábado', horario: '10:00 a 02:00 hs' },
];

const HORARIOS_PILETA_CAMPING = [
  { dia: 'Lunes a Viernes', horario: '12:00 a 20:00 hs' },
  { dia: 'Sábado y Domingo', horario: '11:00 a 20:00 hs' },
];

const TRASLADOS = [
  {
    titulo: 'Lunes a Viernes',
    ida:    ['13:30', '13:46', '14:10'],
    vuelta: ['20:50', '20:30', '20:10'],
  },
  {
    titulo: 'Sábados',
    ida:    ['12:50 · 13:50', '13:06 · 14:06', '13:30 · 14:30'],
    vuelta: ['21:40', '21:05', '20:50'],
  },
  {
    titulo: 'Domingos',
    ida:    ['13:50 · 14:50', '14:06 · 15:06', '14:30 · 15:30'],
    vuelta: ['20:50', '20:16', '20:00'],
  },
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

const DIA_PILETA = [
  {
    titulo: 'Socios',
    semana: ['$15.000', '$10.000', '$6.000'],
    finde:  ['$35.000', '$19.000', '$6.000'],
  },
  {
    titulo: 'No socios',
    semana: ['$28.000', '$14.000', '$10.000'],
    finde:  ['$49.000', '$22.000', '$10.000'],
  },
];

const TEMPORADA = [
  { tipo: 'Grupo Familiar',            contado: '$772.000', tarjeta: '$796.704' },
  { tipo: 'Activo',                    contado: '$349.000', tarjeta: '$360.168' },
  { tipo: 'Menor',                     contado: '$192.000', tarjeta: '$198.144' },
  { tipo: 'Deportista (13 a 25 años)', contado: '$85.000',  tarjeta: '$87.720' },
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

function GridTable({ columns, rows, priceCells = false }) {
  return (
    <div className="iu-temporada-table">
      <div className="iu-temporada-header">
        <span></span>
        {columns.map(c => <span key={c}>{c}</span>)}
      </div>
      {rows.map(r => (
        <div key={r.label} className="iu-temporada-row">
          <span className="iu-temporada-tipo">{r.label}</span>
          {r.values.map((v, i) => (
            <span key={i} className={priceCells ? 'iu-price' : undefined}>{v}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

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
              <p className="iu-card__meta">Temporada de verano · Km 234, RN 9</p>
              <HorarioTable rows={HORARIOS_CAMPING} />
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏊 Pileta del Camping</h3>
              <HorarioTable rows={HORARIOS_PILETA_CAMPING} />
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🚌 Traslados al Camping</h3>
              <p className="iu-card__meta">Diciembre 2026 · EVSHA, línea 502</p>
              {TRASLADOS.map(t => (
                <div key={t.titulo} className="iu-block">
                  <h4 className="iu-subhead">{t.titulo}</h4>
                  <GridTable
                    columns={['Golf', 'Centro', 'Camping']}
                    rows={[
                      { label: 'Ida', values: t.ida },
                      { label: 'Vuelta', values: t.vuelta },
                    ]}
                  />
                </div>
              ))}
              <p className="iu-card__text" style={{ marginTop: '1rem' }}>
                Ante cualquier consulta, comunicate con Secretaría o por WhatsApp al {WHATSAPP}.
              </p>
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
                Sumarte a la familia de Club Belgrano es muy fácil. Acercate a <strong>Secretaría</strong>, completá el formulario y en pocos minutos ya sos socio. Es un trámite personal y se hace directamente en el club.
              </p>
              <p className="iu-card__text" style={{ marginTop: '0.75rem' }}>
                Te esperamos de lunes a viernes de 08:00 a 20:00 hs y los sábados de 08:30 a 12:30 hs. ¿Tenés dudas? Escribinos por WhatsApp al {WHATSAPP}.
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏠 Beneficios — Sede Pellegrini</h3>
              <p className="iu-card__meta">Todo lo que necesitás para entrenar y compartir, en pleno centro.</p>
              <ul className="iu-list">
                <li>Deportes para todas las edades, todo el año</li>
                <li>Vestuarios con duchas</li>
                <li>3 quinchos equipados para tus reuniones y festejos</li>
                <li>Parrillas y cantina</li>
                <li>App exclusiva para socios: ingresá a la sede y reservá quinchos y canchas de tenis desde el celular</li>
              </ul>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">🏕️ Beneficios — Camping</h3>
              <p className="iu-card__meta">Tu lugar para disfrutar del verano y del aire libre.</p>
              <ul className="iu-list">
                <li>Pileta en temporada de verano, con precio especial para socios</li>
                <li>Traslado en colectivo</li>
                <li>2 quinchos cerrados y 1 galería</li>
                <li>La Casona</li>
                <li>Juegos infantiles para los más chicos</li>
                <li>Parrillas y cantina</li>
                <li>Vestuarios con duchas</li>
                <li>Infraestructura deportiva</li>
              </ul>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">ℹ️ Bajas</h3>
              <p className="iu-card__text">
                Si querés darte de baja, contactate con Secretaría. Tené en cuenta que, si volvés a asociarte antes de los 2 años, se aplica una multa según la política del club.
              </p>
            </div>
          </div>
        )}

        {active === 'pileta' && (
          <div className="iu-section">
            <div className="iu-card">
              <h3 className="iu-card__title">🏊 Natación — Clases y entrenamiento</h3>
              <div className="iu-table">
                {PILETA.map((p, i) => (
                  <div key={i} className="iu-table__row">
                    <span className="iu-table__dia">{p.tipo}</span>
                    <span className="iu-table__hora iu-price">{p.precio}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">☀️ Día de pileta — Camping</h3>
              <p className="iu-card__meta">Temporada 2026/2027 · Lunes a viernes de 12:00 a 20:00 hs · Sábados y domingos de 11:00 a 20:00 hs</p>
              {DIA_PILETA.map(d => (
                <div key={d.titulo} className="iu-block">
                  <h4 className="iu-subhead">{d.titulo}</h4>
                  <GridTable
                    columns={['Mayores', 'Menores', 'Infantil']}
                    rows={[
                      { label: 'Lunes a Viernes', values: d.semana },
                      { label: 'Sáb., dom. y feriados', values: d.finde },
                    ]}
                    priceCells
                  />
                </div>
              ))}
            </div>
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">¿Venís seguido? Asociarte te conviene más</h3>
              <p className="iu-card__text">Para conocer los horarios de natación, consultá en Secretaría o escribinos por WhatsApp al {WHATSAPP}.</p>
            </div>
          </div>
        )}

        {active === 'temporada' && (
          <div className="iu-section">
            <div className="iu-card iu-card--highlight">
              <h3 className="iu-card__title">☀️ Temporada Verano 2026/2027</h3>
              <p className="iu-card__text">
                Pileta del Club de Campo — RN9, Km 234.<br />
                <strong>Preventa de diciembre: asegurá tu verano al mejor precio.</strong>
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">💰 Valores por categoría</h3>
              <div className="iu-temporada-table iu-temporada-table--3">
                <div className="iu-temporada-header">
                  <span>Categoría</span>
                  <span>Contado</span>
                  <span>Tarjeta (1 cuota)</span>
                </div>
                {TEMPORADA.map((p, i) => (
                  <div key={i} className="iu-temporada-row">
                    <span className="iu-temporada-tipo">{p.tipo}</span>
                    <span className="iu-price">{p.contado}</span>
                    <span>{p.tarjeta}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">💳 Modalidad de pago</h3>
              <p className="iu-card__text">
                <strong>Financiado:</strong> efectivo o débito automático en tarjeta o en cuenta.<br />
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
                Descargá la app exclusiva para socios y tené el club siempre a mano.
              </p>
              <h4 className="iu-subhead">Empezá en 3 pasos</h4>
              <ol className="iu-steps">
                <li>Descargá la aplicación <strong>Simple Solutions</strong> desde Play Store o App Store.</li>
                <li>Completá el formulario de registro dentro de la app.</li>
                <li>Ingresá tu <strong>número de socio</strong>. Si no lo tenés, pedilo en Secretaría o por WhatsApp al {WHATSAPP}.</li>
              </ol>
              <p className="iu-card__text" style={{ marginTop: '0.75rem' }}>
                <strong>¡Listo!</strong> Vas a recibir tu usuario y contraseña para empezar a usarla.
              </p>
            </div>
            <div className="iu-card">
              <h3 className="iu-card__title">¿Qué podés hacer desde la app?</h3>
              <ul className="iu-list">
                <li>Ingresar a la Sede Pellegrini</li>
                <li>Reservar quinchos</li>
                <li>Reservar canchas de tenis</li>
                <li>Ver tu estado de cuenta</li>
                <li>Consultar actividades</li>
                <li>Gestionar tus datos de socio</li>
              </ul>
              <p className="iu-card__meta" style={{ margin: '0.75rem 0 0' }}>
                ¿Todavía no sos socio? Asociate y empezá a disfrutar de todos los beneficios del club.
              </p>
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
