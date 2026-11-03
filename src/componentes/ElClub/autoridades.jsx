import React from "react";
import "./autoridades.css";


function Autoridades() {
  return (
    <main className="autoridades-main">
<header className="autoridades-hero-clean">
  <div className="autoridades-hero-content">
    <h1 className="autoridades-hero-title">Autoridades</h1>
    <p className="autoridades-hero-subtitle">
      Comisión Directiva del Club Belgrano San Nicolás
    </p>
  </div>
</header>



      <section className="container-fluid sectionAuto" >
        <div className="row">
          <div className="col-lg-12 autoridades-block">
            <h4 className="autoridades-heading">Presidencia</h4>
            <ul className="autoridades-list">
              <li>
                <span className="cargo">Presidente:</span>{" "}
                <span className="nombre">Sr. Ezequiel Parodi</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 autoridades-block">
            <h4 className="autoridades-heading">Titulares</h4>
            <ul className="autoridades-list">
              <li><span className="cargo">Vicepresidente 1º:</span> Sr. Jerónimo Galván</li>
              <li><span className="cargo">Vicepresidente 2º:</span> Sr. Víctor Arnone</li>
              <li><span className="cargo">Secretario General:</span> Sr. Pablo D'Adamo</li>
              <li><span className="cargo">Secretario de Actas:</span> Sr. Daniel Fabiano</li>
              <li><span className="cargo">Tesorero:</span> Sr. Sebastián Reviglio</li>
              <li><span className="cargo">Protesorero:</span> Sr. Pablo Mazzeo</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. Mateo Ferrari</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. José Pendino</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. Héctor Mazzolini</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. Martín Cagrandi</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. Hernán Serenelli</li>
              <li><span className="cargo">Vocal Titular:</span> Sr. Lucas Galván</li>
            </ul>
          </div>

          <div className="col-lg-4 autoridades-block">
            <h4 className="autoridades-heading">Suplentes</h4>
            <ul className="autoridades-list">
              <li><span className="cargo">Vocal Suplente:</span> Sr. Juan Carlos Acuña</li>
              <li><span className="cargo">Vocal Suplente:</span> Sr. Gustavo Zelayeta</li>
              <li><span className="cargo">Vocal Suplente:</span> Sr. Germán Ventimiglia</li>
              <li><span className="cargo">Vocal Suplente:</span> Sr. Fernando López del Sarto</li>
              <li><span className="cargo">Vocal Suplente:</span> Sr. Jorge Garavaglia*</li>
              <li><span className="cargo">Vocal Suplente:</span> Sr. José Marti</li>
            </ul>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Autoridades;