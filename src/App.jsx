import { useState } from 'react'
import HomePage from './pages/Home';
import Navbar from './components/navbar/Navbar';
import FavoritePage from './pages/Favorites';
import FilmDetail from './pages/FilmDetail';

import './App.css'
import Footer from './components/footer/Footer';

function App() {
  const [page, setPage] = useState("home");
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [previousPage, setPreviousPage] = useState("home");
  
  const showFilmDetail = (film) => {
    setPreviousPage(page);
    setSelectedFilm(film);
    setPage("detail");
  };

 let body;

    if (page === "home") {
        body = <HomePage onSelectFilm={showFilmDetail} />;

    } else if (page === "favoritos") {
        body = <FavoritePage onSelectFilm={showFilmDetail} />;

    } else if (page === "detail") {
    body = <FilmDetail
        film={selectedFilm}
        onBack={() =>  setPage(previousPage)}
    />;
}

  return (
    <>
      <Navbar page={page} onPageChange={setPage}/>
      {body}
      <Footer></Footer>
    </>
  )
}

export default App
