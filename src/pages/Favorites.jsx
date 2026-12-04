import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";
import FilmCard from "../components/FilmCard.jsx";

function FavoritePage({onSelectFilm}) {

const {favorites} = useContext(FavoritesContext);

return(

         <>
            {favorites.map(film => (
                
                <FilmCard key={film.id} film={film}  onSelectFilm={onSelectFilm}/>
                
            ))}
        </>
     
);

}


export default FavoritePage;

