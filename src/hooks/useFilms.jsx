import { useState, useEffect } from "react";
import { fetchFilms } from "../services/ghibliApi";

function useFilms() {
    const [films, setFilms] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const controller = new AbortController();

        async function getFilms() {
            try {
                const data = await fetchFilms(controller.signal);
                if (data.error) {
                    throw data.error;
                }
                setFilms(data);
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
        getFilms();

        return () => {
            controller.abort()
        }
    }, []);

    return { films, error, loading };

}

export default useFilms
