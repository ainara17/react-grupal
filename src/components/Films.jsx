import { useEffect, useState } from "react";

function Films({ filmList }) {

    const [films, setFilms] = useState(filmList);
 

    return (
        <>
            <h2>Hola, desde Films</h2>

            {films.map(film => (
                <div className="film" key={film.id}>
                    <span>{film.title}</span>
                </div>
            ))}
        </>
    );
}

export default Films;
