import { useState, useEffect } from "react"
import { fetchFilms } from "../services/ghibliApi.js";

function Films({ saludo }) {
    const [films, setFilms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        const controller = new AbortController();

        async function getFilms() {
            const data = await fetchFilms(controller.signal);
        
            if(data.error){
                if (data.error.name !== "AbortError") {
                        setError(data.error.message);
                    }
            }else{
                setFilms(data);
            }
        }
        getFilms();

        return () => {
            controller.abort()
        }
        

    }, []);

    return(
        <>
        <h2>Hola, desde Films</h2>
        {films.map(film => ( 
            <div className="film" key={film.id}>
                <span>{film.title}</span>

            </div>
        ))}
    
        
        </>
    )
    
}

export default Films