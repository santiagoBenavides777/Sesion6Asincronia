//Una promesa es un objeto que represwenta el resultado futuro de una operacion asincrona
//asincrona puede tener 3 estados
//pending (pendiente): la operacion aun no termino
//fulfilled (cumplida): la operacion termino con exito -> resolve
//rejected (rechazada): la operacion falló -> reject

//Creacion de una promesa
function obtenerproducto(id) {
    return new Promise((resolve, reject) => {
        // Simulamos el llamadom a una base de datos con setTimeout
        setTimeout(() => {
            let productos = {
                "POO1": {nombre: "Laptop", precio: 5200000},
                "POO2": {nombre: "Mouse Genius", precio: 90000},
            };
            let producto = productos[id];
            if (producto) {
                resolve(producto); //se cumplio la promesa =>es exitosa
                console.log(producto);

            } else {
                reject(new Error("producto ${id} no encontrado"));
                console.log("Error de producto");
            }
        }, 2000); // Simulamos un tiempo de espera de 2 segundos
    });
}
//consumir una promesa se puede utilizar .then() /.catch() / finally()
obtenerproducto("POO1")
    .then((producto) => {
        //esto se ejecuta si la promesa es satisfactoria (fulfill)
        console.log("Producto: ", producto.nombre);
        return producto.precio *1.19; //el valor retornado pasa al siguiente .then()
    })
    .then((precioConIVA) => {
        console.log("con IVA: ", precioConIVA.toLocaleString("es-CO"));
    })
    .catch((error) => {
        //esto se ejecuta si existe error en uno de los .then o si la promesa falla (reject)
        console.error("Error: ", error.message);
    });
    .finally(() => {
        //Se ejecuta si hay exito o error
        console.log("5.Operacion finalizada");
    });

    //3. Promesas en paralelo
    //Promises.all - espera que todas se resuelvan
    //Si una falla, todas las promesas fallan
    promises.all([
        obtenerproducto("POO1"),
        obtenerproducto("POO2"),
    ])
    .then(([prod1, prod2]) => {
        console.log("Ambos: ", prod1.nombre, "y", prod2.nombre);
    })
    .catch(error => console.error("Algunas de laspromesas fallo: ", error.message));

    //se esperan a todas las promesas sin importatr si fallan
    promises.allSettled([
        obtenerproducto("POO1"),
        obtenerproducto("POO2"), //aqui fallara
    ])
.then((resultados) => {
    resultados.forEach((res, i) => {
        if (res.status === "fulfilled") {
            console.log(`Promesa ${i + 1} FALLO: `, res.reason.message);
        }
    });
});