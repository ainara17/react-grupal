const API_URL = "https://ghibliapi.vercel.app";

//Función general para todas las peticiones
async function fetchData(endpoint, signal) {
    try {
        const result = await fetch(API_URL + endpoint, {
            signal: signal
        });
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");

        }
        const data = await result.json();
        console.log(data);
        return data;

    } catch (error) {
        console.error(error);
        return {
            error: {
                nombre: error.name,
                mensaje: error.message,
            }
        }


    }

}
//-------------------  Obtener todas las películas ----------------//
async function fetchFilms(signal) {
    return await fetchData("/films", signal);
}

//-------------------  Obtener una película ---------------------//
async function fetchFilmsById(id, signal) {
    return await fetchData(`/films/${id}`, signal);
}

// Obtener todos los personajes
async function fetchCharacters(signal) {
    return await fetchData("/people", signal);
}

// Obtener todas las localizaciones
async function fetchLocations(signal) {
    return await fetchData("/locations", signal);
}

// Obtener todas las especies
async function fetchSpecies(signal) {
    return await fetchData("/species", signal);
}

// Obtener todos los vehículos
async function fetchVehicles(signal) {
    return await fetchData("/vehicles", signal);
}


export {
    fetchFilms,
    fetchCharacters
}