let exito = false;

let promesa = new Promise((resolve, reject) => {
  if (exito) {
    resolve("OK");
  } else {
    reject("Error");
  }
});

promesa
  .then(m => console.log(m))
  .catch(e => console.log(e));

/* Si exito es true muestra "OK"
Si es false muestra "Error"
reject es lo que hace que la promesa “falle” y se capture con .catch() */