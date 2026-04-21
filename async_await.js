/*Escribe una función async que utilice await para esperar una promesa y explique
dónde ocurre la asincronía.*/

function esperar() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promesa resuelta");
    }, 2000);
  });
}

async function ejecutar() {
  console.log("Inicio");

  const resultado = await esperar();
  console.log(resultado);

  console.log("Fin");
}

ejecutar();

/* La asincronía ocurre en la función esperar(), porque usa setTimeout, que no bloquea el programa.
await hace que la función ejecutar() espere la promesa, pero sin detener todo el programa.
Mientras espera, JavaScript puede seguir haciendo otras cosas en el fondo. */