import { useState } from "react";
import "./historia.css";
import portada from "../imagenes/fotoPortadaHistoria.jpg";
import fotoUno from "../imagenes/fotoHistoriaAside.webp";
import fotoDos from "../imagenes/fotoHistoriaAsideTres.jpg";
import fotoTres from "../imagenes/fotoAsideHistoria2.jpg";
import fotoCuatro from "../imagenes/fotoHistoriaAsideCuatro.jpg";

const FOTOS = [fotoUno, fotoCuatro, fotoDos, fotoTres];

const PARRAFOS = [
  `El Club Atlético Belgrano, luego Club Belgrano y actualmente llamado Club Belgrano San Nicolás, es un típico club de barrio fundado el 30 de Mayo de 1927 en San Nicolás de los Arroyos por un grupo de jóvenes veinteañeros, con el fin de agruparse para la práctica de los deportes y en especial el fútbol.`,
  `Esa pasión deportiva se expresa en la promoción del Club Atlético Belgrano para fundar en el mismo 1927 la Liga Deportiva Nicoleña (LDN) con el fin de organizar la práctica local del fútbol, y con el apoyo de don García Núñez adquieren un predio para instalar una importante cancha de fútbol en la actual calle Urquiza. Y esa misma pasión es la que aglutina a las familias de los Socios Fundadores y familias amigas y conforman una importante asociación ya no deportiva sino también social, cultural y familiar. Se incorpora el ajedrez, la Biblioteca Manuel Belgrano y las bochas, y ya en el año 1932 se adquiere unas parcelas en la calle Pellegrini 476 y una importante casona en ellas. Esa es la sede, desde entonces de nuestro Club.`,
  `El Club Atlético Belgrano comienza a crecer exponencialmente con el apoyo de todos los socios y sus familias, se inicia la práctica del básquetbol, maravilloso deporte que capta el corazón de los belgranenses y lo convierten en su principal actividad. Se construyen la cancha de básquetbol de polvo de ladrillo (donde hoy se encuentra el Estadio Fortunato Bonelli), y a continuación en forma paralela, las canchas de tenis y de bochas.`,
  `En los años 1936/1937 se luce en la práctica del básquetbol un gran equipo belgranense al que se lo llamó "La Máquina Roja", conformada por grandes deportistas que luego son dirigentes de la entidad, e incluso algunos Presidentes como Eulogio Antonio Valle y Atilio "Pirucho" Parodi.`,
  `Con el paso del tiempo, el Club adquiere los lotes que conforman todo el lateral de la actual calle Roca. Y con el apoyo de los tres hermanos Córdova realiza importantes mejoras en el edificio de la casona y se construye la cancha de pelota paleta y los vestuarios. Es allí donde se cambia el nombre por primera vez, pasando a ser solamente Club Belgrano, debido a que la entidad desarrolla actividades mucho más amplias que las deportivas.`,
  `Los festejos de las Bodas de Oro en 1952 se enlutan cuando fallece don Cayetano Cavalli, presidente de la institución durante 23 años y diez meses. A partir de ese luctuoso momento comienza a cambiar la historia de la entidad porque unos meses antes se inaugura la pileta de natación, incorporando esa nueva disciplina, y por ello deja de ser un Club de Familias y comienza a convertirse en un club más cosmopolita conformando una base societaria mucho más populosa.`,
  `Durante la década de 1960 surge el mejor fruto basquetbolístico del Club Belgrano, con la conformación de un equipo que hizo época y que se conoció como la "Maquinita Roja". Luego se modifica notoriamente la estructura de la vieja casona de calle Pellegrini 476 y se construye el Estadio Fortunato Bonelli, inaugurado en 1977 y reconstruido y ampliado en el año 2000.`,
  `Actualmente, la entidad se denomina Club Belgrano San Nicolás, debido a la necesidad de distinguir a este Club de otros en las distintas competencias deportivas. El Club ha construido un nuevo gimnasio en la sede e importantes instalaciones en el Club de Campo Manuel Belgrano sobre la autopista Buenos Aires-Rosario, caracterizado por una importante pileta de natación que congrega multitudes en el verano.`,
];

function Historia() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="historia-page">
      {/* Hero */}
      <section className="historia-hero">
        <img src={portada} alt="Historia del Club Belgrano San Nicolás" />
        <div className="historia-hero__overlay" />
        <div className="historia-hero__content">
          <span className="section-label">Club Belgrano San Nicolás</span>
          <h1>Historia</h1>
          <span className="historia-badge">Desde 1927</span>
        </div>
      </section>

      {/* Body */}
      <div className="historia-body">
        {/* Texto */}
        <div className="historia-text">
          {PARRAFOS.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Galería lateral */}
        <figure className="historia-gallery">
          <div className="historia-gallery-grid">
            {FOTOS.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Archivo histórico ${i + 1}`}
                loading="lazy"
                onClick={() => setSelectedImage(src)}
              />
            ))}
          </div>
          <figcaption>Selección Fototeca municipal</figcaption>
        </figure>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="historia-modal" onClick={() => setSelectedImage(null)}>
          <button onClick={() => setSelectedImage(null)}>×</button>
          <img src={selectedImage} alt="Imagen ampliada" />
        </div>
      )}
    </main>
  );
}

export default Historia;
