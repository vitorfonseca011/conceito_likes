import React, { useState } from 'react';
import "./contador.css"

function Contador() {
    const [contador, setContador] = useState(0)
    const [nome, setNome] = useState("João")

    return (
        <div>
            <h2>Contador: {contador}</h2>
            <button  className="contador" onClick={() => setContador(contador + 1)}>Adicionar</button>
            <button className="contador" onClick={() => setContador(contador - 1)}>Remover</button>
            <button className="contador" onClick={() => setContador(0)}>Resetar</button> 

            <h2>Nome: {nome}</h2>
            <button  className="mudarNome" onClick={() => setNome(nome == 'João' ? 'Maria' : 'João')}>Mudar Nome</button>
        </div>
    )
}

export default Contador;