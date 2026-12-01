import {useState} from "react";
export default function Estados(){
    const [contador, setContador]=useState(0);
    const sumar = () => {
        setContador(contadorActual => contadorActual + 1);
    };
    const restar = () => {
        setContador(contadorActual => contadorActual - 1);
    };
    return(
        <div>
            <h1>Contador</h1>
            <h2>Contador: {contador}</h2>
            <button type="button" onClick={sumar}>incrementar</button>
            <br/>
            <button type="button" onClick={restar}>decrementar</button>
        </div>
    )
}