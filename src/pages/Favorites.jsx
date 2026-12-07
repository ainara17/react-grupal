import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";
import Films from "../components/films/Films.jsx";
import { Heart } from "lucide-react";
import styles from "../styles/Favorites.module.css";

function FavoritePage({ onSelectFilm }) {

    const { favorites } = useContext(FavoritesContext);

    return (
        <main className={styles.favoritesPage}>

            {/* ENCABEZADO */}
            <header className={styles.favoritesHeader}>

                <div className={styles.headerIcon}>
                    <Heart size={32} strokeWidth={1.5} />
                </div>

                <h1>Mis películas favoritas</h1>

                <p>
                    Un pequeño rincón para tus historias favoritas
                    del universo Ghibli.
                </p>

                <span className={styles.counter}>
                    {favorites.length} películas guardadas
                </span>

            </header>

            {/* LISTADO DE FAVORITOS */}
            <section className={styles.favoritesContent}>

                {favorites.length > 0 ? (

                    <Films
                        filmList={favorites}
                        onSelectFilm={onSelectFilm}
                    />

                ) : (

                    <div className={styles.emptyState}>

                        <Heart size={48} strokeWidth={1.2} />

                        <h2>Todavía no tienes favoritos</h2>

                        <p>
                            Explora el universo Ghibli y guarda
                            las películas que más te gusten.
                        </p>

                    </div>

                )}

            </section>

        </main>
    );
}

export default FavoritePage;