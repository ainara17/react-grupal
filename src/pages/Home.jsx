import Films from "../components/Films";
import useFilms from "../hooks/useFilms.js";

function HomePage() {
    const { films, error, loading } = useFilms();

    if (loading) {
        return <p>Cargando películas...</p>
    }

    if (error) {
        return <p>Error: {error}</p>
    }

    return (
        <>

            <h1>La aldea de la Chihi </h1>
            <Films filmList={films}></Films>
        </>
    )

}

export default HomePage