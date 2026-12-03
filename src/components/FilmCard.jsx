 import { useContext, useState } from "react";
 import { FavoritesContext } from "../context/FavoritesContext.jsx";
import FilmModal from "./FilmModal.jsx";
function FilmCard({ film }) {

    const {toggleFavorite, isFavorite}= useContext(FavoritesContext);
    const [isModalOpen, setIsModalOpen]= useState(false);

    return (
        <article className="film-card">

            <img
                src={film.image}
                alt={film.title}
                className="film-card-image"
            />

            <div className="film-card-info">
                <h2>{film.title}</h2>

                <p>{film.original_title}</p>

                <p>{film.release_date} · {film.running_time} min</p>

                <p>{film.director}</p>

                <span>{film.rt_score}%</span>

                <button onClick={()=>toggleFavorite(film)}>{isFavorite(film.id) ? "\u2665" : "\u2661"}</button>
                <button className="info" onClick={()=>setIsModalOpen(true)}>Más información</button>
            </div>

            {isModalOpen && (
                <FilmModal film={film} onClose={()=>setIsModalOpen(false)}/>
            )}

        </article>
    )

}

export default FilmCard

