import React from "react";
import Sketch from "react-p5";

let estado = "verde";
let ultimoCambio = 0;

// false = esperando primer clic
// true = está detenido en rojo
// "volver" = está haciendo rojo -> amarillo -> verde
let modo = false;

const setup = (p5, canvasParentRef) => {
  p5.createCanvas(400, 600).parent(canvasParentRef);
  ultimoCambio = p5.millis();
};

const draw = (p5) => {
  p5.background(220);

  let tiempo = p5.millis() - ultimoCambio;

  // Si está haciendo la vuelta
  if (modo === "volver") {
    if (estado === "rojo" && tiempo >= 1000) {
      estado = "amarillo";
      ultimoCambio = p5.millis();
    } else if (estado === "amarillo" && tiempo >= 1000) {
      estado = "verde";
      ultimoCambio = p5.millis();
      modo = false; // Se detiene otra vez
    }
  }

  // Caja del semáforo
  p5.fill(50);
  p5.rect(125, 50, 150, 350, 20);

  // Luz roja
  p5.fill(estado === "rojo" ? p5.color(255, 0, 0) : 80);
  p5.circle(200, 120, 80);

  // Luz amarilla
  p5.fill(estado === "amarillo" ? p5.color(255, 255, 0) : 80);
  p5.circle(200, 220, 80);

  // Luz verde
  p5.fill(estado === "verde" ? p5.color(0, 255, 0) : 80);
  p5.circle(200, 320, 80);

  // Poste
  p5.fill(90);
  p5.rect(185, 400, 30, 150);

  // Botón
  p5.fill(70, 120, 255);
  p5.rect(40, 470, 100, 60, 10);

  p5.fill(255);
  p5.textAlign(p5.CENTER, p5.CENTER);
  p5.textSize(14);
  p5.text("PEATÓN", 90, 500);
};

const mousePressed = (p5) => {
  if (
    p5.mouseX > 40 &&
    p5.mouseX < 140 &&
    p5.mouseY > 470 &&
    p5.mouseY < 530
  ) {
    // Si está en verde, primer clic
    if (estado === "verde" && modo === false) {
      estado = "rojo";
      ultimoCambio = p5.millis();
      modo = true;
    }
    // Si ya está en rojo, segundo clic
    else if (estado === "rojo" && modo === true) {
      modo = "volver";
      ultimoCambio = p5.millis();
    }
  }
};

function Ejercicio4() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Sketch
        setup={setup}
        draw={draw}
        mousePressed={mousePressed}
      />
    </div>
  );
}

export default Ejercicio4;