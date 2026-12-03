import FilmCard from "./FilmCard";

function Films({ filmList }) {

    return (
        <>
            {filmList.map(film => (
                
                <FilmCard key={film.id} film={film}/>

            ))}
        </>
    );
}

export default Films;
