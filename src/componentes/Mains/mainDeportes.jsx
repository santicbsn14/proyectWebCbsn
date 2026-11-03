import './main.css';
import { Link } from "react-router-dom";
import voleyMain from '../imagenes/voley_main.webp';
import futsalMain from '../imagenes/futsal_main.webp';
import futbolMain from '../imagenes/futbol_main.webp';
import basquetMain from '../imagenes/basquet_main.webp';
import ajedrezMain from '../imagenes/ajedrez_main.webp';
import gimnasiaAcuaticaMain from '../imagenes/gimnasia-acuatica-main.webp';
import gimnasiaArtisticaMain from '../imagenes/gimnasia_artistica_main.webp';
import efiMain from '../imagenes/efi_main.webp';
import taekwondoMain from '../imagenes/taekwondo_main.webp';
import rugbyMain from '../imagenes/rugby_main.webp';
import handballMain from '../imagenes/handball_main.webp';
import natacionMain from '../imagenes/natacion_main.webp';
import hockeyMain from '../imagenes/hockey_main.webp';
import gimnasioMain from '../imagenes/gimnasio_main.webp';
import portada from '../imagenes/port-basquet.webp';
const SPORTS = [
  { label: 'Básquet',           img: basquetMain,          to: '/basquet' },
  { label: 'Fútbol',            img: futbolMain,           to: '/futbol' },
  { label: 'Voley',             img: voleyMain,            to: '/voley' },
  { label: 'Rugby',             img: rugbyMain,            to: '/rugby' },
  { label: 'Hockey',            img: hockeyMain,           to: '/hockey' },
  { label: 'Natación',          img: natacionMain,         to: '/natacion' },
  { label: 'Handball',          img: handballMain,         to: '/handball' },
  { label: 'Futsal',            img: futsalMain,           to: '/futsal' },
  { label: 'Ajedrez',           img: ajedrezMain,          to: '/ajedrez' },
  { label: 'Taekwondo',         img: taekwondoMain,        to: '/taekwondo' },
  { label: 'Gimnasia Acuática', img: gimnasiaAcuaticaMain, to: '/gimnasiaAcuatica' },
  { label: 'Gimnasia Artística',img: gimnasiaArtisticaMain,to: '/gimnasiaArtistica' },
  { label: 'Gimnasio',          img: gimnasioMain,         to: '/gimnasio' },
  { label: 'EFI',               img: efiMain,              to: '/EFI' },
];

function MainSports() {
  return (
    <main>
      <section className="page-hero">
        <img src={portada} className="page-hero__img" alt="" />
        <div className="page-hero__overlay" />
        <div className="page-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1 className="page-hero__title">Deportes</h1>
        </div>
      </section>

      <div className="main-grid">
        {SPORTS.map(({ label, img, to }) => (
          <Link key={to} to={to} className="main-card">
            <img src={img} alt={label} loading="lazy" />
            <span className="main-card__label">{label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default MainSports;
