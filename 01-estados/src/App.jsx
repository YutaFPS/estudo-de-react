import { useState } from 'react'
import './App.css'
import Peba from './assets/components/Peba'
import Pepequeno from './assets/components/Pepequeno'
import Guilhermeportoes from './assets/components/Guilhermeportoes'
import ProjetoPomar from './assets/components/ProjetoPomar'
import GaelCaminhoes from './assets/components/GaelCaminhoes'

function App() {
  const [rendimento, setRendimento] = useState(12000)
  
  let salario = 10002

  function incrementarSalario() {
    salario += 10
    setRendimento(rendimento + 25)
    console.log("Novo salário: R$" + salario)



  }

  return (
    <div className="cont-app">
      <h1>Estados e outras coisas</h1>
      <Peba />
      <Pepequeno />
      <Guilhermeportoes />
      <ProjetoPomar />
      <GaelCaminhoes />
      <br />
      Salario: R$ {salario.toFixed(2).replace('.',',')}
      <p>
        Rendimento: R$ {rendimento}
      </p>
      <button onClick={incrementarSalario}>+</button>
    </div>
  )
}

export default App
