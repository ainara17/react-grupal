import FilmInfo from "../components/FilmInfo.jsx";
import Characters from "../components/characters/Characters.jsx";
import useCharacters from "../hooks/useCharacters.jsx";


function FilmDetail({ film, onBack }) {

    const { characters, error, loading } = useCharacters();

    const filmCharacters = characters.filter(character =>
        character.films.some(url =>
            url.endsWith(`/films/${film.id}`)
        )
    );


    return (
        <main className="film-detail">
            <button onClick={onBack}>
                ← Volver
            </button>

            <FilmInfo film={film} />

            <h2>Personajes</h2>

            {loading ? (
                <p>Cargando personajes...</p>
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <Characters characters={filmCharacters} />
            )}

        </main>
    );
}

export default FilmDetail;