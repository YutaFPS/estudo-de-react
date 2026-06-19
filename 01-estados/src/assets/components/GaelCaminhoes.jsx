import { useState } from "react";

function GaelCaminhoes() {
  const [resultado, setResultado] = useState(0)
  
      function calcularPontos(){
          let caminhao = Number(prompt("Quantia de caminhões:"))
          let jare = 90
          let caminhaopreco = 450
          let resultado = ((caminhao * 50) * jare) - (caminhao * caminhaopreco)
          setResultado(resultado);
      }
    return (
      <div className="cont-peba">
          <h2>Gael Jarés</h2>
          <button onClick={calcularPontos}>Calcular Funcionários</button>
          lucro total: R$ {resultado.toFixed(2).replace('.',',')}
      </div>
    )
}

export default GaelCaminhoes