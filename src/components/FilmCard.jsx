 import { useContext, useState } from "react";
 import { FavoritesContext } from "../context/FavoritesContext.jsx";

function FilmCard({ film, onSelectFilm }) {

    const {toggleFavorite, isFavorite}= useContext(FavoritesContext);
   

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
                <button className="info" onClick={()=>onSelectFilm(film)}>Más información</button>
            </div>

            

        </article>
    )

}

export default FilmCard

