import FilmCard from "./FilmCard";

function Films({ filmList, onSelectFilm }) {

    return (
        <>
            {filmList.map(film => (
                
                <FilmCard key={film.id} film={film}  onSelectFilm={onSelectFilm}/>

            ))}
        </>
    );
}

export default Films;
