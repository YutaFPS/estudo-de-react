import React from 'react'
import {useState} from 'react'
import "./GeradorDeSenhas.css"

function GeradorDeSenhas() {
  const [senha, setSenha] = useState(0)
  return (
    <cont className="GeradorDeSenhas">
      <h2>Gerador de Senhas Geracionais</h2>
      <p className='senha'>{senha}</p>
      <button onClick={() => setSenha(senha + 1)}>Botão Geracional</button>
    </cont>
  )
}

export default GeradorDeSenhas