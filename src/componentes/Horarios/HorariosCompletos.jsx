import React, { useEffect, useState } from "react";
import { getSchedules } from "../../client";
import logoNuevo from "../imagenes/logoNuevo.webp";
import "./horariosCompletos.css";
import "../Deportes/sports.css";

function HorariosCompletos() {
  const [allSports, setAllSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSede, setSelectedSede] = useState("todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [openMap, setOpenMap] = useState({});

  useEffect(() => {
    async function fetchAll() {
      try {
        const sports = await getSchedules();
        setAllSports(sports.filter(s => s.categories?.length > 0));
      } catch {
        setError("No se pudieron cargar los horarios. Intentá más tarde.");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const allSedes = [...new Set(
    allSports.flatMap(s => s.categories?.map(c => c.location).filter(Boolean) || [])
  )].sort();

  const filtered = allSports.filter(sport => {
    const matchSearch = sport.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (selectedSede === "todas") return matchSearch;
    return matchSearch && sport.categories?.some(c => c.location?.toLowerCase().includes(selectedSede.toLowerCase()));
  });

  const toggle = (key) => setOpenMap(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="horarios-page">
      <div className="horarios-page__hero">
        <img src={logoNuevo} alt="Club Belgrano" />
        <div className="horarios-page__hero-text">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1>Horarios de Actividades</h1>
          <p>Todos los deportes y categorías</p>
        </div>
      </div>

      <div className="horarios-filters">
        <div className="form-field">
          <label htmlFor="search">Buscar deporte</label>
          <input type="text" id="search" placeholder="Ej: Fútbol, Básquet..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="sede">Filtrar por sede</label>
          <select id="sede" value={selectedSede} onChange={e => setSelectedSede(e.target.value)}>
            <option value="todas">Todas las sedes</option>
            {allSedes.map((s, i) => <option key={i} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="horarios-content">
        {loading && <div className="loading-state"><p>Cargando horarios...</p></div>}
        {!loading && error && <div className="error-state"><p>{error}</p></div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <p>No se encontraron deportes con esos criterios.</p>
            <button className="btn-cbsn btn-cbsn-outline" onClick={() => { setSearchTerm(""); setSelectedSede("todas"); }}>
              Limpiar filtros
            </button>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="sports-grid">
            {filtered.map((sport, si) => (
              <div key={sport._id || si} className="sport-schedule-card">
                <div className="sport-schedule-card__header">
                  <h2>{sport.name}</h2>
                  <span>{sport.categories?.length} {sport.categories?.length === 1 ? 'categoría' : 'categorías'}</span>
                </div>
                <div className="schedule-accordion" style={{ padding: '0.75rem' }}>
                  {sport.categories?.map((cat, ci) => {
                    const key = `${si}-${ci}`;
                    const isOpen = openMap[key] ?? ci === 0;
                    return (
                      <div className="schedule-item" key={cat._key || ci}>
                        <button className={`schedule-item__btn ${isOpen ? 'open' : ''}`} onClick={() => toggle(key)}>
                          {cat.title}
                          <span className="schedule-item__chevron">▼</span>
                        </button>
                        <div className={`schedule-item__body ${isOpen ? 'open' : ''}`}>
                          <div className="schedule-item__meta">
                            {cat.days?.length > 0 && <span><strong>Días:</strong> {cat.days.join(' · ')}</span>}
                            {cat.location && <span><strong>Sede:</strong> {cat.location}</span>}
                            {cat.coaches?.length > 0 && <span><strong>Profesores:</strong> {cat.coaches.join(', ')}</span>}
                          </div>
                          {cat.schedules?.length > 0 && (
                            <ul className="schedule-list">
                              {cat.schedules.map((s, j) => (
                                <li key={s._key || j}><strong>{s.group}</strong><span>{s.startTime}hs — {s.endTime}hs</span></li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="horarios-footer">
        Para inscripciones y aranceles, visitá nuestra sección de <a href="/contacto">Contacto</a>.
      </div>
    </div>
  );
}

export default HorariosCompletos;
