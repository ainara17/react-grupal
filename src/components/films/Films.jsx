import FilmCard from "../filmCards/FilmCard";
import styles from "./Films.module.css"

function Films({ filmList, onSelectFilm }) {

    return (
        <div className={styles.filmList}>
            {filmList.map(film => (
                
                <FilmCard key={film.id} film={film}  onSelectFilm={onSelectFilm}/>

            ))}
        </div>
    );
}

export default Films;
