import React, { useState } from "react";
import emailjs from "emailjs-com";
import '../Instalaciones/instalaciones.css';
import '../Deportes/sports.css';
import portPellegrini from '../imagenes/sede-pellegrini-port.webp';
import fortunatoBonelli from '../imagenes/fortunato-bonelli.webp';
import sociosFundadores from '../imagenes/socios-fundadores.webp';
import quinchoNuevo from '../imagenes/quincho-nuevo.webp';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_k6x5n0i';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

const FOTOS = [
  { src: fortunatoBonelli, caption: 'Estadio "Fortunato Bonelli" — básquet y voley.' },
  { src: sociosFundadores, caption: 'Estadio cerrado "Socios Fundadores" — handball, patín y futsal.' },
  { src: quinchoNuevo, caption: 'Quincho cerrado inaugurado en 2022, con cocina completa y dos televisores.' },
];

function SedePellegrini() {
  const [form, setForm] = useState({ nombre: '', email: '', motivo: 'Cumpleaños', mensaje: '' });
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
      name:     form.nombre,
      email:    form.email,
      message:  `Reserva de quincho — Sede Pellegrini\nMotivo: ${form.motivo}\n\n${form.mensaje}`,
      provincia: '',
      localidad: '',
    }, PUBLIC_KEY)
    .then(() => {
      notify('Reserva enviada con éxito ✅', 'success');
      setForm({ nombre: '', email: '', motivo: 'Cumpleaños', mensaje: '' });
    })
    .catch(() => notify('Error al enviar ❌', 'error'))
    .finally(() => setSending(false));
  };

  return (
    <main className="inst-page">
      {notification && <div className={`contact-toast ${notification.type}`}>{notification.msg}</div>}

      <section className="inst-hero">
        <img src={portPellegrini} alt="Sede Pellegrini" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Instalaciones</span>
          <h1 className="inst-hero__title">Sede Pellegrini</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Espacios</h4>
          <p className="inst-intro">
            Nuestra sede principal en Carlos Pellegrini 476 concentra la mayor parte de la actividad deportiva y social del club, con instalaciones modernas para todos los socios.
          </p>
          <div className="inst-fotos">
            {FOTOS.map((f, i) => (
              <div className="inst-foto-item" key={i}>
                <img src={f.src} alt={f.caption} loading="lazy" />
                {f.caption && <p>{f.caption}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="sport-contact">
          <h4>Reservas de quincho</h4>
          <p>Solo para quinchos · Máximo 3 mesas. Te respondemos al mail ingresado.</p>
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
              <label htmlFor="motivo">Motivo</label>
              <select id="motivo" value={form.motivo} onChange={handleChange}>
                <option>Cumpleaños</option>
                <option>Social</option>
                <option>Laboral</option>
                <option>Otro</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" value={form.mensaje} onChange={handleChange} required placeholder="Contanos más detalles..." />
            </div>
            <button type="submit" className="btn-cbsn" style={{ alignSelf: 'flex-start' }} disabled={sending}>
              {sending ? 'Enviando...' : 'Enviar reserva'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default SedePellegrini;
