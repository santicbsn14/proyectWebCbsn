import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import "../Agenda/AgendaDos.css";
import logoNuevo from "../imagenes/logoNuevo.webp";
import { client } from "../../client";

// ── Helpers ───────────────────────────────────────────────
function parseLinea(linea) {
  if (!linea) return { descripcion: "", hora: null };
  const horaRegex = /(\b\d{1,2}[:.]?\d{0,2})\s*(hs|h|HS|Hs)?\b/;
  const m = linea.match(horaRegex);
  let hora = null;
  if (m) {
    let raw = m[1].replace(".", ":");
    if (/^\d{1,2}$/.test(raw)) raw = raw.padStart(2, "0") + ":00";
    hora = raw;
  }
  const descripcion = linea.replace(horaRegex, "").replace(/^[-\s]+/, "").trim();
  return { descripcion, hora };
}

const sortByHora = (a, b) => {
  if (!a.hora && !b.hora) return 0;
  if (!a.hora) return 1;
  if (!b.hora) return -1;
  return a.hora.localeCompare(b.hora);
};

function formatFecha(key) {
  const [y, m, d] = key.split("-");
  const fecha = new Date(Number(y), Number(m) - 1, Number(d));
  const dia = fecha.toLocaleDateString("es-AR", { weekday: "long" });
  const num = `${d}/${m}`;
  return { dia: dia.charAt(0).toUpperCase() + dia.slice(1), num };
}

function formatDateDisplay(str) {
  if (!str) return "";
  const [y, m, d] = str.split("-");
  return `${d}/${m}/${y}`;
}

// ── Componente de evento (reutilizado en local y visitante) ─
function EventCard({ ev, isLocal }) {
  const lineas = (ev.partidos || []).map(parseLinea).sort(sortByHora);
  return (
    <article className={`agenda-event-card ${isLocal ? "card-local" : "card-visitante"}`}>
      <div className="agenda-event-header">
        <img src={logoNuevo} alt="Club Belgrano" className="agenda-logo" />
        <div>
          <h4 className="agenda-sport">{ev.deporte?.name || "Deporte"}</h4>
          <p className="agenda-event-title">{ev.titulo}</p>
        </div>
      </div>
      <div className="agenda-event-body">
        {ev.lugar && (
          <p className="agenda-event-location">
            <strong>Cancha/Lugar:</strong> {ev.lugar}
          </p>
        )}
        <ul className="partidos-lista">
          {lineas.map((p, i) => (
            <li key={i} className="partido-item">
              <div className="partido-main">
                <span className="partido-desc">{p.descripcion || "—"}</span>
                {p.hora
                  ? <time className="partido-hora">{p.hora}</time>
                  : <span className="partido-hora vacio">s/hora</span>
                }
              </div>
            </li>
          ))}
        </ul>
        {Array.isArray(ev.notas) && ev.notas.length > 0 && (
          <div className="evento-notas">
            <strong>Notas:</strong>
            <ul>{ev.notas.map((n, i) => <li key={i}>{n}</li>)}</ul>
          </div>
        )}
      </div>
    </article>
  );
}

// ── Componente principal ──────────────────────────────────
export default function AgendaEventos() {
  const { id } = useParams();
  const [agenda, setAgenda] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const query = `
      *[_type == "weeklySchedule" && _id == $id][0]{
        _id, title, startDate, endDate,
        events[]-> | order(fecha asc, condicion asc) {
          _id, fecha, titulo, condicion, lugar, partidos, notas,
          deporte->{ _id, name }
        }
      }
    `;
    client
      .fetch(query, { id })
      .then((res) => setAgenda(res))
      .catch((e) => setError(e?.message || "Error al cargar"))
      .finally(() => setLoading(false));
  }, [id]);

  const grouped = useMemo(() => {
    const items = agenda?.events || [];
    const map = {};
    for (const ev of items) {
      const key = ev.fecha.slice(0, 10);
      if (!map[key]) map[key] = { local: [], visitante: [] };
      (ev.condicion === "visitante" ? map[key].visitante : map[key].local).push(ev);
    }
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([dia, buckets]) => ({ dia, ...buckets }));
  }, [agenda]);

  return (
    <div className="agenda-wrapper">
      {/* Hero */}
      <div className="agenda-hero">
        <img src={logoNuevo} className="agenda-hero__logo" alt="Club Belgrano San Nicolás" />
        <span className="agenda-hero__label">Club Belgrano San Nicolás</span>
        <h1 className="agenda-hero__title">
          {agenda?.title || "Agenda Deportiva"}
        </h1>
        {agenda && (
          <div className="agenda-hero__dates">
            <span>{formatDateDisplay(agenda.startDate)}</span>
            <div className="agenda-hero__dates-sep" />
            <span>{formatDateDisplay(agenda.endDate)}</span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="agenda-content">
        {loading && (
          <div className="agenda-state">
            <div className="agenda-spinner" />
            <p>Cargando agenda...</p>
          </div>
        )}

        {!loading && error && (
          <div className="agenda-state">
            <p>Error al cargar la agenda. Intentá de nuevo más tarde.</p>
          </div>
        )}

        {!loading && !error && grouped.length === 0 && (
          <div className="agenda-state">
            <p>No hay eventos cargados para esta agenda.</p>
          </div>
        )}

        {!loading && !error && grouped.map(({ dia, local, visitante }) => {
          const { dia: nombre, num } = formatFecha(dia);
          return (
            <section key={dia} className="agenda-day-block">
              <div className="agenda-day-header">
                <span className="agenda-day-name">{nombre}</span>
                <span className="agenda-day-num">{num}</span>
              </div>

              <div className="agenda-columns">
                <div className="agenda-col col-local">
                  <div className="col-header">
                    <span className="col-title">Local</span>
                  </div>
                  {local.length === 0
                    ? <p className="col-empty">—</p>
                    : local.map(ev => <EventCard key={ev._id} ev={ev} isLocal={true} />)
                  }
                </div>

                <div className="agenda-col col-visitante">
                  <div className="col-header">
                    <span className="col-title">Visitante</span>
                  </div>
                  {visitante.length === 0
                    ? <p className="col-empty">—</p>
                    : visitante.map(ev => <EventCard key={ev._id} ev={ev} isLocal={false} />)
                  }
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="agenda-footer">
        Club Belgrano San Nicolás · cbsn.com.ar
      </div>
    </div>
  );
}
