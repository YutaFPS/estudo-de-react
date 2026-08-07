import React from 'react'
import './Cabecalho.css'

function Cabecalho() {
  return (
    <div className='cabecalho'>
         
        <header>
           
            <h1 className='titulo-far'>Farmárcia</h1>
            <p className='subtitulo-far'>Sob nova direção de Waluigi</p>
            <img className='logo-farmarcia' src="../public/wario-removebg-preview.png"/>
            <img className='logo-parceria' src="./cumprimento.png"/>
            <img className='logo-farluigi' src="../public/waluigi-removebg-preview.png"/>
            
        </header>
        
      
    </div>
  )
}

export default Cabecalho