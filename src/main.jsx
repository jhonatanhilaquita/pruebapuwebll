import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from "react-router-dom"

import Navegacion from './componentes/Navegacion.jsx'

import Inicio from "./Inicio.jsx"
import Pag2 from "./Pag2.jsx"
import Pag3 from "./Pag3.jsx"
import Pag4 from "./Pag4.jsx"
import Pag5 from "./Pag5.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="container my-3">

        {/* 1. Título */}
        <div className="row border p-3 text-center">
          <div className="col-12">
            <h1>Mi Proyecto Web</h1>
          </div>
        </div>

        {/* 2. Menú */}
        <div className="row border p-2">
          <div className="col-12">
            <Navegacion />
          </div>
        </div>

        {/* 3. Contenido (izquierda) y Redes Sociales (derecha) */}
        <div className="row border">
          <div className="col-md-8 border-end p-3">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/Pag2" element={<Pag2 />} />
              <Route path="/Pag3" element={<Pag3 />} />
              <Route path="/Pag4" element={<Pag4 />} />
              <Route path="/Pag5" element={<Pag5 />} />
            </Routes>
          </div>

          <div className="col-md-4 p-3">
            <h4>Redes Sociales</h4>
            <ul>
              <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://www.tiktok.com" target="_blank" rel="noreferrer">TikTok</a></li>
            </ul>
          </div>
        </div>

        {/* 4. Footer */}
        <div className="row border p-3 text-center">
          <div className="col-12">
            <p className="m-0">Jhonatan Brayan Quispe Hilaquita</p>
          </div>
        </div>

      </div>
    </BrowserRouter>
  </StrictMode>,
)
