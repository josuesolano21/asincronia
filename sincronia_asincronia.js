/*A. Crea un ejemplo sincrónico y otro asincrónico explicando en un comentario qué
diferencia observas.*/

function ejemploSincronico() {
    console.log("Ejemplo sincrónico: Inicio");
    console.log("Ejemplo sincrónico: Proceso 1");
    console.log("Ejemplo sincrónico: Proceso 2");
    console.log("Ejemplo sincrónico: Fin");
}

function ejemploAsincronico() {
    console.log("Ejemplo asincrónico: Inicio");
    setTimeout(() => {
        console.log("Ejemplo asincrónico: Proceso 1");
    }, 1000);
    setTimeout(() => {
        console.log("Ejemplo asincrónico: Proceso 2");
    }, 2000);
    console.log("Ejemplo asincrónico: Fin");
}

/*Diferencia observada:
En el ejemplo sincrónico, las instrucciones se ejecutan una tras otra de manera secuencial. 
En el ejemplo asincrónico, las instrucciones que involucran operaciones asíncronas (como setTimeout) no bloquean la ejecución del código. El programa continúa ejecutándose mientras espera a que se completen las operaciones asíncronas, lo que permite que otras tareas se realicen simultáneamente. En Este Caso "Fin" Se imprime antes de el proceso 1 y 2 */