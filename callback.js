function saludar(callback) {
  setTimeout(() => {
    callback("Hola después de 2 segundos");
  }, 2000);
}

saludar(function(mensaje) {
  console.log(mensaje);
});

/*setTimeout espera 2 segundos y luego ejecuta el callback.
El callback depende de eso porque solo se ejecuta cuando termina el tiempo. */