import Films from "../components/Films";
import { useState, useEffect } from "react";
import { fetchFilms } from "../services/ghibliApi.js";

function HomePage() {
    const [films, setFilms] = useState([]);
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
        console.log("1", films);
        

        return () => {
            controller.abort()
        }
        

    }, []);



    

    return(
        <>
        
        <h1>La aldea de la Chihi </h1>
        <Films filmList={films}></Films>
        </>
    )
    
}

export default HomePage