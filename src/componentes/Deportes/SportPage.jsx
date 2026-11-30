/**
 * SportPage — componente genérico para TODOS los deportes.
 * Props:
 *   name      : string  — nombre del deporte (coincide con sport.name en la API)
 *   portada   : string  — import de imagen de portada
 */
import React, { useEffect, useState } from "react";
import emailjs from "emailjs-com";
import { getSchedules } from "../../client";
import logoNuevo from '../imagenes/logoNuevo.webp';
import './sports.css';
import sportDescriptions from './sportDescriptions';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_k6x5n0i';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

function SportPage({ name, portada }) {
  const [sportData, setSportData] = useState(null);
  const [openIdx, setOpenIdx] = useState(0);
  const [form, setForm] = useState({ nombre: '', email: '', categoria: '', mensaje: '' });
  const [notification, setNotification] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const sports = await getSchedules();
        const found = sports.find(s => s.name === name);
        setSportData(found || null);
        // Pre-seleccionar primera categoría
        if (found?.categories?.length > 0) {
          setForm(f => ({ ...f, categoria: found.categories[0].title }));
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchData();
  }, [name]);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const notify = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      name:     form.nombre,
      email:    form.email,
      message:  `Deporte: ${name}\nCategoría: ${form.categoria}\n\n${form.mensaje}`,
      provincia: '',
      localidad: '',
    }, PUBLIC_KEY)
    .then(() => {
      notify('Mensaje enviado con éxito ✅', 'success');
      setForm({ nombre: '', email: '', categoria: sportData?.categories?.[0]?.title || '', mensaje: '' });
    })
    .catch(() => notify('Error al enviar ❌', 'error'))
    .finally(() => setSending(false));
  };

  return (
    <main className="sport-page">
      {notification && <div className={`contact-toast ${notification.type}`}>{notification.msg}</div>}

      {/* Hero */}
      <section className="sport-page__hero">
        <img src={portada} alt={name} />
        <div className="sport-page__hero-overlay" />
        <div className="sport-page__hero-content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="sport-page__hero-title">{name}</h1>
        </div>
      </section>

      {/* Body */}
      <div className="sport-page__body">

        {/* Horarios */}
        <div className="sport-schedules">
          {sportDescriptions[name] && <p className="sport-intro">{sportDescriptions[name]}</p>}
          <h4>Horarios</h4>

          {!sportData && (
            <p className="empty-msg">No se pudieron cargar los horarios. Intentá más tarde.</p>
          )}
          {sportData?.categories?.length === 0 && (
            <p className="empty-msg">No hay horarios cargados para este deporte.</p>
          )}

          <div className="schedule-accordion">
            {sportData?.categories?.map((cat, i) => (
              <div className="schedule-item" key={cat._key || i}>
                <button
                  className={`schedule-item__btn ${openIdx === i ? 'open' : ''}`}
                  onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                >
                  {cat.title}
                  <span className="schedule-item__chevron">▼</span>
                </button>
                <div className={`schedule-item__body ${openIdx === i ? 'open' : ''}`}>
                  <div className="schedule-item__meta">
                    {cat.days?.length > 0 && <span><strong>Días:</strong> {cat.days.join(' · ')}</span>}
                    {cat.location && <span><strong>Sede:</strong> {cat.location}</span>}
                    {cat.coaches?.length > 0 && <span><strong>Profesores:</strong> {cat.coaches.join(', ')}</span>}
                  </div>
                  {cat.schedules?.length > 0 && (
                    <ul className="schedule-list">
                      {cat.schedules.map((s, j) => (
                        <li key={s._key || j}>
                          <strong>{s.group}</strong>
                          <span>{s.startTime}hs — {s.endTime}hs</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Formulario contacto */}
        <div className="sport-contact">
          <h4>Contactar profesores</h4>
          <p>Completá el formulario y te responderemos al mail ingresado.</p>
          <form className="sport-form" onSubmit={handleSubmit}>
            <div className="sport-form__row">
              <div className="form-field">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text" id="nombre"
                  value={form.nombre} onChange={handleChange}
                  required placeholder="Tu nombre"
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  type="email" id="email"
                  value={form.email} onChange={handleChange}
                  required placeholder="tu@email.com"
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="categoria">Categoría</label>
              <select id="categoria" value={form.categoria} onChange={handleChange}>
                {sportData?.categories?.map((cat, i) => (
                  <option key={i} value={cat.title}>{cat.title}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                value={form.mensaje} onChange={handleChange}
                required placeholder="Escribí tu consulta..."
              />
            </div>
            <button
              type="submit"
              className="btn-cbsn"
              style={{ alignSelf: 'flex-start' }}
              disabled={sending}
            >
              {sending ? 'Enviando...' : 'Enviar mensaje'}
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}

export default SportPage;
