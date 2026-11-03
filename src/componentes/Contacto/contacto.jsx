import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./contacto.css";

function Contacto() {
  const [form, setForm] = useState({ inputNombre:'', inputEmail:'', inputProvincia:'', inputLocalidad:'', inputMessage:'' });
  const [notification, setNotification] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const showNotification = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.send("service_48vpef8","template_k6x5n0i",{
      name: form.inputNombre, email: form.inputEmail,
      provincia: form.inputProvincia, localidad: form.inputLocalidad, message: form.inputMessage,
    }, "hRSiJamaLq6Y7oKoj")
    .then(() => { showNotification("Mensaje enviado con éxito ✅","success"); setForm({ inputNombre:'', inputEmail:'', inputProvincia:'', inputLocalidad:'', inputMessage:'' }); })
    .catch(() => showNotification("Error al enviar ❌","error"));
  };

  return (
    <main className="contact-page">
      {notification && <div className={`contact-toast ${notification.type}`}>{notification.msg}</div>}

      <div className="contact-hero">
        <span className="section-label">Club Belgrano San Nicolás</span>
        <h1>Contacto</h1>
      </div>

      <div className="contact-body">
        <div className="contact-info">
          <h3>Dónde estamos</h3>
          <address>
            <span><strong>Sede principal:</strong> Carlos Pellegrini 476</span>
            <span><strong>Club de Campo:</strong> Km 234, RN9</span>
            <span><strong>Sede Morteo:</strong> Av. Morteo 20</span>
            <span><strong>Tel:</strong> 0336 445-4540</span>
            <span>San Nicolás de los Arroyos, Buenos Aires</span>
          </address>
          <iframe
            className="contact-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.276150747003!2d-60.223823485130204!3d-33.337734599121696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b767855bb456eb%3A0x76b58e866dc3ba09!2sClub%20Belgrano%20San%20Nicolas!5e0!3m2!1ses-419!2sar!4v1651008507071!5m2!1ses-419!2sar"
            allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Club Belgrano"
          />
        </div>

        <div className="contact-form-wrap">
          <h3>Envianos un mensaje</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="inputNombre">Nombre y apellido</label>
                <input type="text" id="inputNombre" value={form.inputNombre} onChange={handleChange} required placeholder="Juan Pérez" />
              </div>
              <div className="form-field">
                <label htmlFor="inputEmail">Email</label>
                <input type="email" id="inputEmail" value={form.inputEmail} onChange={handleChange} required placeholder="tu@email.com" />
              </div>
            </div>
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="inputProvincia">Provincia</label>
                <input type="text" id="inputProvincia" value={form.inputProvincia} onChange={handleChange} placeholder="Buenos Aires" />
              </div>
              <div className="form-field">
                <label htmlFor="inputLocalidad">Localidad</label>
                <input type="text" id="inputLocalidad" value={form.inputLocalidad} onChange={handleChange} placeholder="San Nicolás" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="inputMessage">Mensaje</label>
              <textarea id="inputMessage" value={form.inputMessage} onChange={handleChange} required placeholder="Escribí tu consulta..." style={{ height: '130px' }} />
            </div>
            <button type="submit" className="btn-cbsn" style={{ alignSelf: 'flex-start' }}>Enviar mensaje</button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Contacto;
