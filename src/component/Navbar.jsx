import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Navbar.css' // Importamos los estilos que crearemos luego

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">Mi P5 Lab</div>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/ejercicio1">Ejercicio 1</Link></li>
        <li><Link to="/ejercicio2">Ejercicio 2</Link></li>
        <li><Link to="/ejercicio3">Ejercicio 3</Link></li>
        <li><Link to="/ejercicio4">Ejercicio 4</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar