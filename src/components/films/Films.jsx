import FilmCard from "../filmCards/FilmCard";
import styles from "./Films.module.css"

function Films({ filmList }) {

    return (
        <div className={styles.filmList}>
            {filmList.map(film => (
                
                <FilmCard key={film.id} film={film}/>

            ))}
        </div>
    );
}

export default Films;
