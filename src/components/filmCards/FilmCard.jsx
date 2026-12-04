import { useContext, useState } from "react";
import { FavoritesContext } from "../../context/FavoritesContext.jsx";
import FilmModal from "../FilmModal.jsx";
import styles from "./FilmCard.module.css"

function FilmCard({ film }) {

    const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <article className={styles.filmCard}>

            <img
                src={film.image}
                alt={film.title}
                className={styles.filmCardImage}
            />

            <div className={styles.filmCardInfo}>

                <h2 className={styles.filmTitle}>
                    {film.title}
                </h2>

                <p className={styles.filmMetadata}>
                    {film.release_date} · {film.running_time} min
                </p>

                <span className={styles.filmScore}>
                    {film.rt_score}%
                </span>

                <button className={styles.favoriteButton}  onClick={() => toggleFavorite(film)} >
                    {isFavorite(film.id) ? "\u2665" : "\u2661"}
                </button>

                <button className={styles.infoButton} onClick={() => setIsModalOpen(true)}>
                     Más información
                </button>

            </div>

            {isModalOpen && (
                <FilmModal
                    film={film}
                    onClose={() => setIsModalOpen(false)}
                />
            )}

        </article>
    )

}

export default FilmCard

