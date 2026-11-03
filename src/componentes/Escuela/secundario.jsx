import React, { useState } from "react";
import emailjs from "emailjs-com";
import '../Instalaciones/instalaciones.css';
import '../Deportes/sports.css';
import portSecundaria from '../imagenes/secu-port.webp';
import secuUno from '../imagenes/secuUno.webp';
import secuDos from '../imagenes/secuDos.webp';
import secuTres from '../imagenes/secuTres.webp';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_i6k9eib';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

function Secundaria() {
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
      nivel: 'Escuela Secundaria',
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
        <img src={portSecundaria} alt="Escuela Secundaria" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Escuelas</span>
          <h1 className="inst-hero__title">Escuela Secundaria</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Nivel Secundario</h4>
          <p className="inst-intro">
            El Instituto Polimodal Manuel Belgrano se funda en marzo del 2000. Tras la Ley provincial de 2010 pasa a llamarse Escuela de Educación Secundaria Club Belgrano, completando los 6 años de estudios.
          </p>
          <p className="inst-intro">
            Más de 20 años de vida institucional y más de 450 egresados son muestra de nuestra labor en la formación de jóvenes con valores, salud, espíritu deportivo y sólida formación académica.
          </p>
          <div className="inst-fotos">
            {[secuUno, secuDos, secuTres].map((src, i) => (
              <div className="inst-foto-item" key={i}>
                <img src={src} alt={`Secundaria foto ${i + 1}`} loading="lazy" />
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

export default Secundaria;
