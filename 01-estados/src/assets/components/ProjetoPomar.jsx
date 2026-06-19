import { useState } from "react";
function ProjetoPomar() {
const [resultado, setResultado] = useState()

    function calcularPontos(){
        let iniciallaranja = Number(prompt("laranjas iniciais:"))
        let finallaranja = Number(prompt("laranjas finais:"))
        let resultado = iniciallaranja - finallaranja
        setResultado(resultado);
    }
  return (
    <div className="cont-peba">
        <h2>Projeto Pomar</h2>
        <button onClick={calcularPontos}>Calcular Laranjas</button>
        laranjas: {resultado}
    </div>
  )
}

export default ProjetoPomar