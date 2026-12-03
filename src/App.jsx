import { useState } from 'react'
import HomePage from './pages/Home';

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HomePage></HomePage>
    </>
  )
}

export default App
