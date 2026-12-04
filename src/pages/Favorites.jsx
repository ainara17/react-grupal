import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext.jsx";
import FilmCard from "../components/filmCards/FilmCard.jsx";

function FavoritePage() {

const {favorites} = useContext(FavoritesContext);

return(

         <>
            {favorites.map(film => (
                
                <FilmCard key={film.id} film={film}/>
                
            ))}
        </>
     
);

}


export default FavoritePage;

