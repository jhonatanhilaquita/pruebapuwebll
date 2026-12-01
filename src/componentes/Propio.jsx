import "../stilos/Propio.css"
export default function Propio({titulo, nombre, descripcion}) {
    return(
        <div className="tpropio">
            <h1>{titulo}</h1>
            <h4>{nombre}</h4>
            <p>{descripcion}</p>
        </div>
    )
}