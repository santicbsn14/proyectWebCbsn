import React from "react";
import { Link } from "react-router-dom";
import logoNuevo from "../imagenes/logoNuevo.webp";
import "./qrLanding.css";

export default function QRLanding() {
  return (
    <main className="qr-page">
      <div className="qr-inner">

        {/* Logo + bienvenida */}
        <div className="qr-header">
          <img src={logoNuevo} alt="Club Belgrano San Nicolás" className="qr-logo" />
          <h1 className="qr-title">Club Belgrano<br />San Nicolás</h1>
          <p className="qr-sub">¿Qué querés consultar?</p>
        </div>

        {/* Las dos opciones */}
        <div className="qr-options">
          <Link to="/horarios" className="qr-card">
            <span className="qr-card__icon">📅</span>
            <span className="qr-card__label">Horarios</span>
            <span className="qr-card__desc">Todos los deportes y categorías</span>
            <span className="qr-card__arrow">→</span>
          </Link>

          <Link to="/info-util" className="qr-card">
            <span className="qr-card__icon">ℹ️</span>
            <span className="qr-card__label">Info Útil</span>
            <span className="qr-card__desc">Cuotas, horarios de sede, cómo asociarse y más</span>
            <span className="qr-card__arrow">→</span>
          </Link>
        </div>

        <p className="qr-footer">clubbelgrano.com.ar</p>
      </div>
    </main>
  );
}
