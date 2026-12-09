# Studio Ghibli — Catálogo de películas

Aplicación web desarrollada en equipo con **React** que consume la API de Studio Ghibli para consultar y explorar su catálogo de películas. Permite visualizar las películas en tarjetas, consultar información ampliada, filtrar el catálogo y guardar películas favoritas.

## Equipo

- Ainara
- Adrián
- Markel
- Pipe

## Funcionalidades

- **Catálogo de películas:** obtiene el listado de películas desde la API y lo muestra mediante tarjetas.
- **Películas destacadas:** muestra una selección aleatoria de tres películas del catálogo.
- **Búsqueda:** permite buscar películas por título.
- **Filtros:** permite filtrar por director y año de estreno. Los filtros se pueden combinar.
- **Detalle de película:** muestra información ampliada, como director, productor y descripción.
- **Favoritos:** permite añadir o quitar películas de la lista de favoritos.
- **Persistencia:** conserva los favoritos en `localStorage`, por lo que siguen disponibles al recargar la página.
- **Navegación interna:** permite cambiar entre el catálogo, favoritos y el detalle de una película mediante estado de React.

## Tecnologías

- React 19
- JavaScript (ES Modules)
- Vite
- Fetch API
- React Hooks (`useState`, `useEffect`, `useContext`)
- Context API
- `localStorage`
- CSS y CSS Modules
- Oxlint

## API utilizada

El proyecto consume la API pública de Studio Ghibli:

- Base URL: `https://ghibliapi.vercel.app`
- Endpoint utilizado por la aplicación: `GET /films`
- Recurso: [Studio Ghibli API](https://ghibliapi.vercel.app/)

La petición se centraliza en `src/services/ghibliApi.js`. El hook `useFilms` utiliza esa función para obtener las películas y gestionar los estados de carga y error.

## Estructura del proyecto

```text
react-grupal/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── films/
│   │   │   ├── Films.jsx
│   │   │   └── Films.module.css
│   │   ├── filmCards/
│   │   │   ├── FilmCard.jsx
│   │   │   └── FilmCard.module.css
│   │   ├── navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── FilmCard.jsx
│   │   ├── FilmInfo.jsx
│   │   └── Test.jsx
│   ├── context/
│   │   └── FavoritesContext.jsx
│   ├── hooks/
│   │   ├── useFilms.jsx
│   │   ├── useFilmFilters.jsx
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   ├── Favorites.jsx
│   │   ├── FilmDetail.jsx
│   │   └── Home.jsx
│   ├── services/
│   │   └── ghibliApi.js
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

> La estructura refleja los archivos presentes en la versión del proyecto revisada. Algunos archivos, como `useLocalStorage.js`, `components/FilmCard.jsx` y `components/Test.jsx`, están presentes pero no forman parte del flujo principal descrito.

## Instalación y ejecución

### Requisitos

- Node.js
- npm

### Pasos

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/ainara17/react-grupal.git
   ```

2. Entrar en la carpeta:

   ```bash
   cd react-grupal
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección local que indique Vite en la terminal.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run lint` | Ejecuta Oxlint para analizar el código. |

## Organización técnica

- `services/`: concentra las llamadas a la API.
- `hooks/`: contiene la lógica reutilizable para obtener películas y aplicar filtros.
- `context/`: comparte el estado de favoritos entre componentes.
- `components/`: reúne componentes reutilizables de interfaz.
- `pages/`: contiene las vistas principales.
- `App.jsx`: controla la vista actual y la película seleccionada.
- `main.jsx`: monta React y envuelve la aplicación con `FavoritesProvider`.

## Estado del proyecto y posibles mejoras

La documentación corresponde al código incluido en la versión revisada. Como posibles mejoras se plantea:

- Unificar o eliminar las implementaciones duplicadas/no utilizadas de `FilmCard`.
- Completar o retirar `useLocalStorage.js`, que está vacío en esta versión.
- Mejorar la normalización y presentación de errores de la API.
- Añadir pruebas para hooks y componentes.
- Valorar el uso de una librería de enrutamiento si la aplicación crece.
- Añadir estados vacíos y mensajes específicos en la vista de favoritos.

## Licencia y atribuciones

Este proyecto es un ejercicio educativo de desarrollo frontend. Los datos de películas se obtienen de la API pública de Studio Ghibli. Los derechos de las obras, personajes, imágenes y marcas de Studio Ghibli pertenecen a sus respectivos titulares.    