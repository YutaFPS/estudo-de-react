import { useState } from "react";

function Guilhermeportoes() {
const [resultado, setResultado] = useState()

    function calcularPontos(){
        let clt = Number(prompt("Funcionarios CLT:"))
        let pj = Number(prompt("Funcionários PJ:"))
        let estagiario = Number(prompt("Funcionários estagiários:"))
        let resultado = clt + pj + estagiario
        setResultado(resultado);
    }
  return (
    <div className="cont-peba">
        <h2>Guilherme Portões</h2>
        <button onClick={calcularPontos}>Calcular Funcionários</button>
        pontos: {resultado}
    </div>
  )
}

export default Guilhermeportoes