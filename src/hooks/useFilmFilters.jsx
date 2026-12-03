import { useState } from "react";

function useFilmsFilters(films) {
    const [search, setSearch] = useState("");
    const [director, setDirector] = useState("todos");
    const [year, setYear] = useState("todos");
 


    const directors = [...new Set(
        films.map(film => film.director)
    )];

    const years = [...new Set(
        films.map(film => film.release_date)
    )].sort((a, b) => Number(b) - Number(a));

    // Aplicar todos los filtros
    const filteredFilms = films.filter(film => {
        const matchesTitle = film.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesDirector =
            director === "todos"  || film.director === director;

        const matchesYear =
            year === "todos" ||  film.release_date === year;

        return matchesTitle && matchesDirector && matchesYear;
    });
    return {
        search,
        setSearch,
        director,
        setDirector,
        year,
        setYear,
        directors,
        years,
        filteredFilms
    };
}

export default useFilmsFilters