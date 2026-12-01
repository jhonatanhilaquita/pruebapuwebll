import { Link } from "react-router-dom";

export default function Navegacion(){
    return(
        <nav className="d-flex gap-5">
            <Link to="/">Inicio</Link>
            <Link to="/Pag2">Carrusel</Link>
            <Link to="/Pag3">grilla</Link>
            <Link to="/Pag4">estado</Link>
            <Link to="/Pag5">libre</Link>
        </nav>
    )
}