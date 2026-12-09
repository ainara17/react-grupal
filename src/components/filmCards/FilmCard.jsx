import { useContext } from "react";
import { FavoritesContext } from "../../context/FavoritesContext.jsx";
import { Heart, ArrowUpRight } from "lucide-react";
import styles from "./FilmCard.module.css"

function FilmCard({ film, onSelectFilm }) {

    const { toggleFavorite, isFavorite } = useContext(FavoritesContext);


    return (
        <article className={styles.filmCard}>

            <div className={styles.imageContainer}>
                <img
                    src={film.image || film.movie_banner}
                    alt={film.title}
                    className={styles.filmCardImage}
                />


                <button
                    className={styles.favoriteButton}
                    onClick={() => toggleFavorite(film)}
                    aria-pressed={isFavorite(film.id)}
                    aria-label={isFavorite(film.id) ? "Quitar de favoritos" : "Añadir a favoritos"}
                >
                    <Heart
                        size={22}
                        strokeWidth={1.5}
                        fill={isFavorite(film.id) ? "currentColor" : "none"}
                    />
                </button>
            </div>
            <div className={styles.filmCardInfo}>

                <h2 className={styles.filmTitle}>
                    {film.title}
                </h2>

                <div className={styles.metadataRow}>

                    <p className={styles.filmMetadata}>
                        {film.release_date} · {film.running_time} min
                    </p>

                    <span className={styles.filmScore} title="Rotten Tomatoes">
                        <span role="img" aria-label="Rotten Tomatoes"><img src="src/assets/rotten-tomatoes-64px.png" alt="Rotten Tomatoes" width="80" /></span>
                        {film.rt_score}%
                    </span>

                </div>



                <button className={styles.infoButton} onClick={() => onSelectFilm(film)}>
                    Más información
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>

            </div>



        </article>
    )

}

export default FilmCard

