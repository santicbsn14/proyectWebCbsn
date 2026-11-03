import React, { useState } from "react";
import emailjs from "emailjs-com";
import '../Instalaciones/instalaciones.css';
import '../Deportes/sports.css';
import portJardin from '../imagenes/jardin-port.webp';
import jardinUno from '../imagenes/jardinuno.webp';
import jardinDos from '../imagenes/jardindos.webp';
import jardinTres from '../imagenes/jardintres.webp';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_i6k9eib';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

const VALORES = [
  'Capaces de trabajar en equipo con conductas solidarias y respeto a las normas.',
  'Desarrollados como agentes multiplicadores de la salud, favoreciendo la inclusión.',
  'Que conozcan y autorregulen sus emociones con sólidos valores.',
  'Preparados para competir sanamente en todos los órdenes de la vida.',
  'Con hábitos saludables vinculados a la alimentación variada y equilibrada.',
  'Que practiquen ejercicios físicos orientados al desarrollo motriz y la iniciación al deporte.',
];

function Jardin() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });
  const [notification, setNotification] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const notify = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      nombre: form.nombre,
      email: form.email,
      nivel: 'Jardín de Infantes',
      mensaje: form.mensaje,
    }, PUBLIC_KEY)
    .then(() => {
      notify('Mensaje enviado con éxito ✅', 'success');
      setForm({ nombre: '', email: '', mensaje: '' });
    })
    .catch(() => notify('Error al enviar ❌', 'error'))
    .finally(() => setSending(false));
  };

  return (
    <main className="inst-page">
      {notification && <div className={`contact-toast ${notification.type}`}>{notification.msg}</div>}

      <section className="inst-hero">
        <img src={portJardin} alt="Jardín de Infantes" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Escuelas</span>
          <h1 className="inst-hero__title">Jardín de Infantes</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Nivel Inicial</h4>
          <p className="inst-intro">
            El Club Belgrano comienza en 1980 su acción educativa a través del Jardín de Infantes, aprobado en 1983 (Res. 2384/83). Buscamos formar personas:
          </p>
          <ul className="inst-list">
            {VALORES.map((v, i) => <li key={i}>{v}</li>)}
          </ul>
          <div className="inst-fotos" style={{ marginTop: '1rem' }}>
            {[jardinUno, jardinDos, jardinTres].map((src, i) => (
              <div className="inst-foto-item" key={i}>
                <img src={src} alt={`Jardín foto ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        <div className="sport-contact">
          <h4>Inscripciones</h4>
          <p>Completá el formulario y te respondemos al mail ingresado.</p>
          <form className="sport-form" onSubmit={handleSubmit}>
            <div className="sport-form__row">
              <div className="form-field">
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" value={form.nombre} onChange={handleChange} required placeholder="Tu nombre" />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" value={form.email} onChange={handleChange} required placeholder="tu@email.com" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" value={form.mensaje} onChange={handleChange} required placeholder="Consultá sobre inscripciones, vacantes, etc." />
            </div>
            <button type="submit" className="btn-cbsn" style={{ alignSelf: 'flex-start' }} disabled={sending}>
              {sending ? 'Enviando...' : 'Enviar consulta'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Jardin;
