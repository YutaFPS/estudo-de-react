import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Cabecalho from '../Components/Cabecalho'
import Convite from '../Components/Convite'
import GeradorDeSenhas from '../Components/GeradorDeSenhas'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="cont-app">
      <Cabecalho />
      <Convite />
      <GeradorDeSenhas />
      
    </div>
    
    
  )
}

export default App
