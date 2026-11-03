import React, { useState } from "react";
import emailjs from "emailjs-com";
import '../Instalaciones/instalaciones.css';
import '../Deportes/sports.css';
import portPrimaria from '../imagenes/primaria_port.webp';
import primariaUno from '../imagenes/primariauno.webp';
import primariaDos from '../imagenes/primariados.webp';
import primariaTres from '../imagenes/primariatres.webp';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_i6k9eib';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

function Primaria() {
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
      nivel: 'Escuela Primaria',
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
        <img src={portPrimaria} alt="Escuela Primaria" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Escuelas</span>
          <h1 className="inst-hero__title">Escuela Primaria</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Nivel Primario</h4>
          <p className="inst-intro">
            Luego del Jardín, en 1984 se inaugura el Nivel Primario. Nuestra propuesta se basa en una educación integral, inclusiva y deportiva, formando individuos reflexivos, críticos y capaces de compartir con el otro en comunidad.
          </p>
          <p className="inst-intro">
            La formación está acompañada por el EOE, la Escuela de Deportes y proyectos de campamentismo, salidas educativas, Educación Artística e Inglés desde el primer ciclo.
          </p>
          <div className="inst-fotos">
            {[primariaUno, primariaDos, primariaTres].map((src, i) => (
              <div className="inst-foto-item" key={i}>
                <img src={src} alt={`Primaria foto ${i + 1}`} loading="lazy" />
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

export default Primaria;
