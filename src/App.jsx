import { useState } from 'react'
import HomePage from './pages/Home';
import Navbar from './components/navbar/Navbar';
import FavoritePage from './pages/Favorites';

import './App.css'

function App() {
  const [page, setPage] = useState("home");
  let body = (page == "home") ? <HomePage /> : <FavoritePage/>;

  return (
    <>
      <Navbar page={page} onPageChange={setPage}/>
      {body}
    </>
  )
}

export default App
