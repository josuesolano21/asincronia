/* B. Simula una operación bloqueante y explica por qué afecta al flujo del programa. */

console.log("Inicio");

function bloquear() {
  // Simula una tarea que tarda mucho
  for (let i = 0; i < 500000; i++) {}
  console.log("Tarea terminada");
}

bloquear();

console.log("Fin");

/*bucle for tarda un tiempo en ejecutarse y bloquea el programa.
Mientras se ejecuta, no puede pasar nada más.

Por eso:

Se imprime "Inicio"
Se ejecuta toda la tarea (tarda)
Luego se imprime "Tarea terminada"
Finalmente "Fin"

Afecta el flujo porque el programa se queda “ocupado” y no puede avanzar hasta terminar esa tarea.*/