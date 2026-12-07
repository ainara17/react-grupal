import { useState } from "react";
import Films from "../components/films/Films";
import useFilms from "../hooks/useFilms";
import useFilmsFilters from "../hooks/useFilmFilters";
import Hero from "../components/hero/Hero";
import { ChevronDown } from "lucide-react";
import styles from "../styles/Home.module.css";


function HomePage({ onSelectFilm }) {
    const { films, error, loading } = useFilms();
    const {
        search,
        setSearch,
        director,
        setDirector,
        year,
        setYear,
        directors,
        years,
        filteredFilms
    } = useFilmsFilters(films);


    const randomFilms = [...films]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    if (loading) {
        return <p>Cargando películas...</p>
    }

    if (error) {
        return <p>Error: {error}</p>
    }

    return (
        <>
            <div className={styles.portada}>

                <Hero />
                <section className={styles.featuredSection}>
                    <h2>Películas destacadas</h2>

                    <div className={styles.featuredFilms}>
                        {randomFilms.map(film => (
                            <img onClick={() => onSelectFilm(film)}
                                src={film.image}
                                alt={film.title}
                                className="film-card-image"
                                key={film.id}
                            />
                        ))}
                    </div>

                </section>
                <a href="#catalog" className={styles.scrollDown}>
                    <span>Explora todas películas</span>
                    <ChevronDown size={32} strokeWidth={1.5} aria-hidden="true" />
                </a>


            </div>

            <section id="catalog" className={styles.catalogSection}>
                <h2>Películas del estudio</h2>
                <div className={styles.filters}>

                    <input type="text" placeholder="Busca a la Chiji" value={search} onChange={(e) => setSearch(e.target.value)}></input>
                    <select value={director} onChange={(e) => setDirector(e.target.value)}>
                        <option value="todos">Todos los directores</option>
                        {directors.map(director => (
                            <option value={director} key={director}>
                                {director}
                            </option>
                        ))}
                    </select>
                    <select value={year} onChange={(e) => setYear(e.target.value)}>
                        <option value="todos">Todos los años</option>
                        {years.map(year => (
                            <option value={year} key={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
                <Films filmList={filteredFilms} onSelectFilm={onSelectFilm}></Films>
            </section>

        </>
    )

}

export default HomePage