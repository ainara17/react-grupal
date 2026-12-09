# El Mapa de Ghibli

Aplicación web desarrollada en React que permite explorar el universo cinematográfico de Studio Ghibli mediante el consumo de una API externa.

La aplicación permite descubrir películas, consultar información sobre sus personajes, realizar búsquedas, combinar filtros y crear una colección personal de favoritos.

El proyecto combina una arquitectura modular con una identidad visual inspirada en Studio Ghibli.

## Equipo

- Ainara
- Adrián
- Markel
- Pipe

## Índice

- [Funcionalidades](#funcionalidades)
- [Tecnologías](#tecnologías)
- [API utilizada](#api-utilizada)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Scripts disponibles](#scripts-disponibles)
- [Arquitectura y organización](#arquitectura-y-organización)
- [Hooks de React](#hooks-de-react)
- [Gestión de favoritos](#gestión-de-favoritos)
- [Diseño e identidad visual](#diseño-e-identidad-visual)
- [Futuras mejoras](#futuras-mejoras)
- [Documentación](#documentación)
- [Atribuciones](#atribuciones)

## Funcionalidades

- Portada temática con animaciones CSS.
- Selección aleatoria de películas destacadas.
- Catálogo de películas de Studio Ghibli.
- Búsqueda por título.
- Filtros combinables por director y año de estreno.
- Consulta de información detallada de cada película.
- Visualización de los personajes asociados a cada película.
- Gestión de una colección personal de favoritos.
- Persistencia de favoritos mediante localStorage.
- Navegación entre las diferentes vistas.
- Diseño responsive.

## Tecnologías

| Tecnología | Utilización |
|---|---|
| React | Desarrollo de interfaces mediante componentes. |
| JavaScript (ES Modules) | Lógica y organización del código. |
| Vite | Entorno de desarrollo y compilación. |
| Fetch API | Consumo de la API externa. |
| React Hooks | Gestión del estado y efectos. |
| Context API | Gestión global de favoritos. |
| localStorage | Persistencia de datos. |
| CSS y CSS Modules | Diseño, estilos y animaciones. |
| Lucide React | Iconografía. |
| Oxlint | Análisis estático del código. |
| Git y GitHub | Control de versiones y trabajo colaborativo. |

## API utilizada

El proyecto consume la API pública de Studio Ghibli, que proporciona información sobre las películas y sus personajes.

- **API:** [Studio Ghibli API](https://ghibliapi.vercel.app/)
- **Formato:** JSON.
- **Autenticación:** No requiere API Key.

### Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/films` | Obtención del catálogo de películas. |
| GET | `/people` | Obtención del listado de personajes. |

Las peticiones se centralizan en `src/services/ghibliApi.js` mediante las funciones `fetchFilms()` y `fetchCharacters()`.

Los personajes se relacionan con las películas mediante sus identificadores, utilizando los métodos `filter()`, `some()` y `endsWith()`.

## Estructura del proyecto

```text
react-grupal/
├── public/
│   └── docs/
├── src/
│   ├── assets/
│   │   ├── fondos/
│   │   ├── fonts/
│   │   ├── hero/
│   │   └── logos/
│   ├── components/
│   │   ├── characters/
│   │   ├── filmCards/
│   │   ├── films/
│   │   ├── footer/
│   │   ├── hero/
│   │   └── navbar/
│   ├── context/
│   │   └── FavoritesContext.jsx
│   ├── hooks/
│   │   ├── useCharacters.jsx
│   │   ├── useFilms.jsx
│   │   └── useFilmFilters.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── FilmDetail.jsx
│   │   └── Favorites.jsx
│   ├── services/
│   │   └── ghibliApi.js
│   ├── styles/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git.

No requiere backend propio, base de datos ni API Key.

### 1. Clonar el repositorio

```bash
git clone https://github.com/ainara17/react-grupal.git
```

### 2. Acceder al proyecto

```bash
cd react-grupal
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir en el navegador la dirección indicada por Vite, habitualmente `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la compilación de producción. |
| `npm run preview` | Visualiza la compilación de producción. |
| `npm run lint` | Ejecuta el análisis estático del código. |

## Arquitectura y organización

El proyecto sigue una arquitectura modular basada en la separación de responsabilidades y la reutilización de componentes.

| Directorio | Responsabilidad |
|---|---|
| `assets/` | Recursos gráficos y tipográficos. |
| `components/` | Componentes reutilizables de interfaz. |
| `context/` | Gestión del estado global. |
| `hooks/` | Lógica reutilizable. |
| `pages/` | Vistas principales. |
| `services/` | Comunicación con la API. |
| `styles/` | Estilos globales y de páginas. |

### Arquitectura de componentes

```text
main.jsx
└── FavoritesProvider
    └── App
        ├── Navbar
        ├── HomePage
        │   ├── Hero
        │   └── Films
        │       └── FilmCard
        ├── FilmDetail
        │   └── Characters
        ├── FavoritePage
        │   └── Films
        │       └── FilmCard
        └── Footer
```

La navegación se gestiona desde `App.jsx` mediante el estado de React y el renderizado condicional de las diferentes páginas, sin utilizar React Router.

## Hooks de React

### Hooks nativos

| Hook | Función |
|---|---|
| `useState` | Gestión del estado de la aplicación. |
| `useEffect` | Peticiones a la API y persistencia de datos. |
| `useContext` | Acceso al contexto global de favoritos. |

### Custom Hooks

| Hook | Función |
|---|---|
| `useFilms` | Obtención de películas y gestión de carga y errores. |
| `useCharacters` | Obtención de personajes y gestión de carga y errores. |
| `useFilmFilters` | Gestión de búsquedas y filtros combinables. |

Los hooks permiten separar la lógica de la presentación y facilitar el mantenimiento del código.

## Gestión de favoritos

Los favoritos se gestionan mediante Context API, permitiendo compartir su estado entre los diferentes componentes de la aplicación.

Se utiliza localStorage para conservar las películas guardadas después de recargar la página.

```text
FilmCard
    ↓
toggleFavorite()
    ↓
FavoritesContext
    ├── FavoritePage
    └── localStorage
```

Los datos se almacenan localmente en el navegador, sin necesidad de cuentas de usuario ni bases de datos externas.

## Diseño e identidad visual

La identidad visual está inspirada en la naturaleza, los paisajes y la estética cinematográfica de Studio Ghibli.

### Paleta cromática

| Color | Código |
|---|---|
| Verde principal | `#627368` |
| Verde secundario | `#758C65` |
| Verde acento | `#9AA680` |
| Fondo crema | `#F8F3E9` |
| Beige rosado | `#F2E4DC` |
| Verde claro | `#D6D9C1` |
| Verde oscuro | `#34443A` |

Los estilos se organizan mediante variables CSS, CSS Modules y estilos globales, utilizando Flexbox, Grid y media queries para adaptar la interfaz a diferentes pantallas.

### Portada animada

La portada se construye mediante recursos gráficos independientes: fondo, tren, estela y logotipo.

El movimiento del tren, su reflejo y los efectos del agua se generan mediante animaciones CSS y reglas `@keyframes`, sin utilizar vídeos ni GIF.

### Iconografía

Se utiliza Lucide React para representar acciones, información cinematográfica y atributos de los personajes.

Debido a que la API no proporciona imágenes de los personajes, se utilizan iconos genéricos como alternativa visual.

## Futuras mejoras

- Incorporar React Router para disponer de rutas individuales.
- Añadir recomendaciones de películas relacionadas.
- Implementar un sistema de caché para las peticiones.
- Incorporar un modo oscuro.
- Mejorar la gestión de errores.
- Añadir mensajes cuando los filtros no devuelvan resultados.
- Estabilizar la selección de películas destacadas.
- Incorporar paginación.
- Mejorar la accesibilidad.
- Incorporar pruebas de componentes y hooks.
- Desplegar la aplicación en producción.

## Documentación

La memoria técnica recoge información ampliada sobre la arquitectura, las funcionalidades, el diseño y las decisiones técnicas del proyecto.

[Consultar memoria técnica](public/docs/Memoria_Ghibli_minimalista_codigo.pdf)

## Atribuciones

Proyecto desarrollado con fines educativos.

- [Studio Ghibli API](https://ghibliapi.vercel.app/): información de películas y personajes.
- [Lucide React](https://lucide.dev/): biblioteca de iconos.
- [Google Fonts](https://fonts.google.com/): recursos tipográficos.

Los derechos de las películas, personajes, imágenes y marcas de Studio Ghibli pertenecen a sus respectivos titulares.

El proyecto no está afiliado oficialmente a Studio Ghibli. Los permisos de reutilización de los recursos gráficos y tipográficos locales están pendientes de verificación.