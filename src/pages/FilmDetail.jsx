import FilmInfo from "../components/FilmInfo.jsx";

function FilmDetail({ film, onBack }) {

    return (
        <main className="film-detail">
            <button onClick={onBack}>
                ← Volver
            </button>

            <FilmInfo film={film} />

        </main>
    );
}

export default FilmDetail;