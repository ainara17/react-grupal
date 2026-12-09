
function FilmInfo ({film}){

    return (
            <section>
            <img src={film.image} alt= {`Portada de: ${film.title}`} />
            <p><strong>Director: </strong>{film.director}</p>
            <p><strong>Productor: </strong>{film.producer}</p>
            <p><strong>Descripción: </strong>{film.description}</p>

        </section>
    )
}

export default FilmInfo;