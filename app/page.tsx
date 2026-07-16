"use client";

import { useState } from "react";
import styles from "./page.module.css";

// Variables 
interface Pelicula {
  id: number;
  titulo: string;
  anio: number;
  director: string;
  sinopsis: string;
  calificacion: number;
  imagen: string;
}

// Definición de la interfaz para las Props del Modal
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  pelicula: Pelicula | null;
}

// Componente Modal Reutilizable y Tipado
const Modal = ({ isOpen, onClose, pelicula }: ModalProps) => {
  if (!isOpen || !pelicula) return null;

  return (
    <div className={styles.modal__overlay} onClick={onClose}>
      {/* e.stopPropagation() evita que al hacer clic dentro del modal se active el onClose del fondo */}
      <div className={styles.modal__content} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modal__close} onClick={onClose}>
          &times;
        </button>
        <div className={styles.modal__body}>
          <img 
            src={pelicula.imagen} 
            alt={pelicula.titulo} 
            className={styles.modal__image} 
          />
          <div className={styles.modal__info}>
            <h2>{pelicula.titulo}</h2>
            <p className={styles.modal__year}>Año: {pelicula.anio}</p>
            <p><strong>Director:</strong> {pelicula.director}</p>
            <p><strong>Calificación:</strong> ⭐ {pelicula.calificacion}/10</p>
            <p className={styles.modal__synopsis}><strong>Sinopsis:</strong> {pelicula.sinopsis}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Datos de prueba: Arreglo de películas
const peliculasData: Pelicula[] = [
  {
    id: 1,
    titulo: "Inception",
    anio: 2010,
    director: "Christopher Nolan",
    sinopsis: "Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños, se le da la tarea inversa de plantar una idea en la mente de un director general.",
    calificacion: 8.8,
    imagen:"/peliculas/1.jpg",
  },
  {
    id: 2,
    titulo: "Spider-Man: Into the Spider-Verse",
    anio: 2018,
    director: "Bob Persichetti",
    sinopsis: "El adolescente Miles Morales se convierte en el Spider-Man de su universo y debe unirse a cinco individuos con poderes de araña de otras dimensiones para detener una amenaza para todas las realidades.",
    calificacion: 8.4,
    imagen:"/peliculas/2.jpg",
  },
  {
    id: 3,
    titulo: "Interstellar",
    anio: 2014,
    director: "Christopher Nolan",
    sinopsis: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de garantizar la supervivencia de la humanidad.",
    calificacion: 8.7,
    imagen:"/peliculas/3.jpg",
  },
  {
    id: 4,
    titulo: "The Matrix",
    anio: 1999,
    director: "Lana Wachowski, Lilly Wachowski",
    sinopsis: "Cuando un hermoso extraño lleva al hacker Neo a un inframundo severo, descubre la terrible verdad: la vida que conoce es un engaño elaborado por una malévola ciberinteligencia.",
    calificacion: 8.7,
    imagen: "/peliculas/4.jpg",
  },
];

// Componente Principal
export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<Pelicula | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenModal = (pelicula: Pelicula) => {
    setSelectedMovie(pelicula);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  return (
    <main className={styles.main}>
      <h1>Galería de Películas</h1>
      
      {/* Grid de Películas */}
      <div className={styles.gallery__grid}>
        {peliculasData.map((pelicula) => (
          <div 
            key={pelicula.id} 
            className={styles.movie__card}
            onClick={() => handleOpenModal(pelicula)}
          >
            <div className={styles.image__wrapper}>
              <img src={pelicula.imagen} alt={pelicula.titulo} />
            </div>
            <div className={styles.movie__info}>
              <h3>{pelicula.titulo}</h3>
              <span>{pelicula.anio}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal  */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        pelicula={selectedMovie} 
      />
    </main>
  );
}