import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";
import Characters from "../components/characters/Characters.jsx";
import useCharacters from "../hooks/useCharacters.jsx";

import { Heart } from "lucide-react";
import styles from "../styles/FilmDetail.module.css";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Clapperboard,
    UserRound
} from "lucide-react";

function FilmDetail({ film, onBack }) {

    const { characters, error, loading } = useCharacters();

    const filmCharacters = characters.filter(character =>
        character.films.some(url =>
            url.endsWith(`/films/${film.id}`)
        )
    );

    const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

    return (
        <main className={styles.filmDetail}>

            {/* BANNER */}
            <div className={styles.banner}>
                <img src={film.movie_banner} alt="" />
            </div>

            <div className={styles.detailContent}>

                {/* BOTÓN VOLVER */}
                <div className="buttonsDetail">

                    <button
                        className={styles.backButton}
                        onClick={onBack}
                    >
                        <ArrowLeft size={18} />
                        Volver
                    </button>


                    <button
                        className={styles.favoriteButton}
                        onClick={() => toggleFavorite(film)}
                        aria-pressed={isFavorite(film.id)}
                        aria-label={isFavorite(film.id) ? "Quitar de favoritos" : "Añadir a favoritos"}
                    >
                        <Heart
                            size={32}
                            strokeWidth={1.5}
                            fill={isFavorite(film.id) ? "currentColor" : "none"}
                        />
                    </button>
                </div>

                {/* INFORMACIÓN DE LA PELÍCULA */}
                <section className={styles.filmInfo}>

                    {/* Carátula */}

                    <img
                        className={styles.poster}
                        src={film.image}
                        alt={`Portada de ${film.title}`}
                    />


                    {/* Información general */}
                    <div className={styles.infoContainer}>

                        <h1>{film.title}</h1>

                        <p className={styles.originalTitle}>
                            {film.original_title}
                        </p>

                        <div className={styles.metadata}>
                            <span>
                                <CalendarDays size={18} />
                                {film.release_date}
                            </span>

                            <span>
                                <Clock size={18} />
                                {film.running_time} min
                            </span>

                            <span>
                                <img src="src/assets/rotten-tomatoes-64px.png" alt="Rotten Tomatoes" width="80" /> {film.rt_score}%
                            </span>
                        </div>

                        <div className={styles.credits}>
                            <p>
                                <Clapperboard size={20} />
                                <strong>Director:</strong>
                                {film.director}
                            </p>

                            <p>
                                <UserRound size={20} />
                                <strong>Productor:</strong>
                                {film.producer}
                            </p>
                        </div>

                        <div className={styles.description}>
                            <h2>Sinopsis</h2>
                            <p>{film.description}</p>
                        </div>

                    </div>

                </section>

                {/* PERSONAJES */}
                <section className={styles.charactersSection}>

                    <h2 className={styles.sectionTitle}>
                        Personajes
                    </h2>

                    {loading ? (
                        <p>Cargando personajes...</p>
                    ) : error ? (
                        <p>Error: {error}</p>
                    ) : (
                        <Characters characters={filmCharacters} />
                    )}

                </section>

            </div>

        </main>
    );
}

export default FilmDetail;