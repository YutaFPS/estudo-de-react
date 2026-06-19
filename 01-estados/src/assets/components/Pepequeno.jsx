import { useState } from "react";

function Pepequeno() {
  const [resultado, setResultado] = useState(0)
 
     function calcularPontos(){
         let sapatos = Number(prompt("preço por par de calçados:"))
         let trocas = Number(prompt("trocas:"))
         let resultado = sapatos*trocas
         setResultado(resultado);
     }
   return (
     <div className="cont-pepequeno">
         <h2>Calcular quantia em vale trocas</h2>
         <button onClick={calcularPontos}>Calcular</button>
         quantidade em vale trocas: {resultado.toFixed(2).replace('.',',')}
     </div>
   )
 }
 

export default Pepequeno