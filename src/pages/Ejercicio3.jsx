import React from 'react'
import Sketch from 'react-p5'

const Ejercicio3 = () => {
  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 400).parent(canvasParentRef)
    p5.angleMode(p5.DEGREES) // ¡SÚPER IMPORTANTE! Así usamos grados (0 a 360) en vez de radianes
  }

  const draw = (p5) => {
    p5.background(245, 247, 250) // Fondo limpio

    // Centro y tamaño de nuestra torta
    const centerX = 250
    const centerY = 200
    const diameter = 250

    p5.strokeWeight(2)
    p5.stroke(255) // Bordes blancos para separar las porciones de la torta

    // --- PORCIÓN 1: setup() ---
    // Representa una pequeña porción (ej. de 0 a 45 grados) porque se ejecuta una sola vez.
    p5.fill(46, 204, 113) // Verde
    p5.arc(centerX, centerY, diameter, diameter, 0, 45, p5.PIE)

    // --- PORCIÓN 2: draw() ---
    // Representa el resto de la torta (de 45 a 360 grados) porque es el bucle continuo.
    p5.fill(230, 126, 34) // Naranja
    p5.arc(centerX, centerY, diameter, diameter, 45, 360, p5.PIE)


    // --- CUADRO DE REFERENCIAS / LEYENDA (A la derecha) ---
    p5.textAlign(p5.LEFT, p5.CENTER)
    p5.noStroke()

    // Referencia de setup()
    p5.fill(46, 204, 113) // Cuadrado verde
    p5.rect(420, 140, 20, 20, 4)
    p5.fill(50)
    p5.textSize(14)
    p5.text("setup() - Se ejecuta 1 vez", 450, 150)

    // Referencia de draw()
    p5.fill(230, 126, 34) // Cuadrado naranja
    p5.rect(420, 180, 20, 20, 4)
    p5.fill(50)
    p5.text("draw() - Bucle infinito", 450, 190)


    // --- TEXTO ACUMULATIVO O INFORMATIVO ---
    p5.textAlign(p5.CENTER, p5.CENTER)
    p5.fill(100)
    p5.textSize(12)
    p5.text("Ciclo de Vida de p5.js en gráfico de torta", centerX, centerY + 160)
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Ejercicio 3: Ciclo de Vida (Gráfico de Torta)</h2>
      <p>Representación circular de cómo se distribuye el programa entre la configuración y el bucle.</p>
      <Sketch setup={setup} draw={draw} />
    </div>
  )
}

export default Ejercicio3;