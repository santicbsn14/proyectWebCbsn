import React, { useEffect, useState } from "react";
import { getWeeklySchedules } from "../../client";
import './agendaListContainer.css';
import { useNavigate } from "react-router-dom";

function AgendaListContainer() {
  const [agendas, setAgendas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAgendas() {
      const data = await getWeeklySchedules();
      const conEventos = data.filter(a => Array.isArray(a.events) && a.events.length > 0);
      setAgendas(conEventos.slice(0, 4));
    }
    fetchAgendas();
  }, []);

  if (agendas.length === 0) return null;

  return (
    <div className="agenda-grid">
      {agendas.map((agenda) => (
        <article
          key={agenda._id}
          className="agenda-card"
          onClick={() => navigate(`/agenda/${agenda._id}`)}
        >
          {agenda.coverImage
            ? <img src={agenda.coverImage} alt={agenda.title} className="agenda-card__img" />
            : <div className="agenda-card__img-placeholder">Sin imagen</div>
          }
          <div className="agenda-card__body">
            <h3 className="agenda-card__title">{agenda.title}</h3>
            <p className="agenda-card__dates">{agenda.startDate} — {agenda.endDate}</p>
            <p className="agenda-card__count">{agenda.events?.length || 0} eventos programados</p>
            <div className="agenda-card__sports">
              {[...new Set(agenda.events.map(e => e.sport?.name))].filter(Boolean).map((sport, i) => (
                <span key={i} className="sport-badge">{sport}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default AgendaListContainer;
