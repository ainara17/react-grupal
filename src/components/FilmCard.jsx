
function FilmCard({ film }) {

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

                <button>❤️</button>
            </div>

        </article>
    )

}

export default FilmCard

