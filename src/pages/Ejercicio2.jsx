import React from 'react'
import Sketch from 'react-p5'

const Ejercicio2 = () => {
  const setup = (p5, canvasParentRef) => {
    // Creamos el lienzo de 400x400
    const canvas = p5.createCanvas(400, 400).parent(canvasParentRef)
    
    // LECCIÓN DE HOY: Le decimos al canvas que no use fondo por defecto
    // Esto permite que la transparencia de HTML/CSS funcione correctamente
    canvas.style('background-color', 'transparent')
  }

  const draw = (p5) => {
    // ¡NUEVO MÉTODO! En lugar de p5.background(), usamos clear()
    // Borra los dibujos del fotograma anterior dejando el fondo 100% transparente
    p5.clear() 

    // Grosor del borde general
    p5.strokeWeight(4)

    // --- 1. CÍRCULO GRANDE ---
    p5.stroke(10, 50, 150) 
    p5.fill(0, 150, 255) 
    p5.ellipse(200, 200, 300, 300)

    // --- 2. CÍRCULO MEDIANO ---
    p5.stroke(80, 10, 120)
    p5.fill(180, 50, 255)
    p5.ellipse(200, 200, 200, 200)

    // --- 3. CÍRCULO PEQUEÑO (Centro) ---
    p5.stroke(255, 50, 100) 
    p5.noFill() // Este método ya lo conocés de tu clase [cite: 83]
    p5.ellipse(200, 200, 100, 100)
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Ejercicio 2: La Flor Digital (Fondo Transparente)</h2>
      <Sketch setup={setup} draw={draw} />
    </div>
  )
}

export default Ejercicio2