import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext(null);

/**
 * 
 * Se crea el provider ( el que se encarga de pasar el contexto al children) para la lista de favoritos
 * 
 */

export function FavoritesProvider({children}){
    const [favorites,setFavorites] = useState(()=>{

        // Recuperamos desde favoritos
        const favList = localStorage.getItem("favoritos");
        return favList ? JSON.parse(favList) : [];
    });

//Guardamos en favoritos cuando cambien    
    useEffect(()=>{
        localStorage.setItem(
            "favoritos",
            JSON.stringify(favorites)
        );
    }, [favorites]);


    //comprobamos si un elemento esta en favoritos

    const isFavorite=(id)=>{
        return favorites.some(film => film.id === id);
    };
    
    //Guardamos en favoritos

    const addFavorite=(film)=>{
        setFavorites(prev =>{
            if(prev.some(fav => fav.id === film.id)){
                return prev;
            }

            return [...prev, film];
        });
    };


    //eliminar pelicula

    const removeFavorite = (id) => {
        setFavorites (prev => 
            prev.filter(film => film.id !== id)
        );
    } ;

    //toggle

    const toggleFavorite = (film) => {
        if (isFavorite(film.id)) {
            removeFavorite(film.id);
        } else {
            addFavorite(film);
        }
    };
    return (
        <FavoritesContext
        value={{
            favorites,
            addFavorite,
            removeFavorite, 
            toggleFavorite, 
            isFavorite
        }}
        >
            {children}
        </FavoritesContext>
    );

}



