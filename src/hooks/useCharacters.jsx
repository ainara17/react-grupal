import { useState, useEffect } from "react";
import { fetchCharacters } from "../services/ghibliApi";

function useCharacters() {
    const [characters, setCharacters] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const controller = new AbortController();

        async function getCharacters() {
            try {
                const data = await fetchCharacters(controller.signal);
                if (data.error) {
                    throw data.error;
                }
                setCharacters(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        getCharacters();

        return () => {
            controller.abort()
        }
    }, []);

    return { characters, error, loading };

}

export default useCharacters;
