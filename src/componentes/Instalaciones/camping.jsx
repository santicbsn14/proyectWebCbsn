import React, { useState } from "react";
import emailjs from "emailjs-com";
import '../Instalaciones/instalaciones.css';
import '../Deportes/sports.css';
import portCamping from '../imagenes/camping-port.webp';
import foto0 from '../imagenes/foto-camping0.webp';
import foto1 from '../imagenes/foto-camping1.webp';
import foto2 from '../imagenes/foto-camping2.webp';
import foto3 from '../imagenes/quinchocamp.webp';
import foto4 from '../imagenes/quinchocampdos.webp';
import foto5 from '../imagenes/padelcamp.webp';
import foto6 from '../imagenes/basquetcamp.webp';

const SERVICE_ID  = 'service_48vpef8';
const TEMPLATE_ID = 'template_k6x5n0i';
const PUBLIC_KEY  = 'hRSiJamaLq6Y7oKoj';

const FOTOS = [
  { src: foto0, caption: 'Gran cantidad de mesas rodeadas de parrillas y canillas para la hora de la comida.' },
  { src: foto1, caption: 'Quincho abierto que funciona como patio de la cantina.' },
  { src: foto2, caption: null },
  { src: foto3, caption: null },
  { src: foto4, caption: null },
  { src: foto5, caption: 'Canchas de pádel disponibles para socios.' },
  { src: foto6, caption: 'Cancha de básquet al aire libre.' },
];

function Camping() {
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
      message:  `Reserva de quincho — Club de Campo\nMotivo: ${form.motivo}\n\n${form.mensaje}`,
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
        <img src={portCamping} alt="Club de Campo" />
        <div className="inst-hero__overlay" />
        <div className="inst-hero__content">
          <span className="section-label">Instalaciones</span>
          <h1 className="inst-hero__title">Club de Campo</h1>
        </div>
      </section>

      <div className="inst-body">
        <div className="inst-gallery">
          <h4>Espacios</h4>
          <p className="inst-intro">
            Nuestro club de campo, ubicado en la RN9 KM 234, ofrece todos los servicios necesarios para pasar un día de actividades al aire libre: piletas, quinchos con parrillas, jardines, calesita para los más chicos, vestuarios con duchas y mucho más.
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

export default Camping;
