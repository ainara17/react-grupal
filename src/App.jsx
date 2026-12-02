import { useState } from 'react'
import Films from './components/Films';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <span>Hello, world</span>
    <Films></Films>
    </>
  )
}

export default App
