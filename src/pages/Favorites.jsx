import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";
import FilmCard from "../components/filmCards/FilmCard.jsx";
import styles from "../components/films/Films.module.css"

function FavoritePage() {

const {favorites} = useContext(FavoritesContext);

return(

         <div className={styles.filmList}>
            {favorites.map(film => (
                
                <FilmCard key={film.id} film={film}/>
                
            ))}
        </div>
     
);

}


export default FavoritePage;

