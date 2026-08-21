//Funcion que simula buscar a los clientes

function buscarCliente(id) {

    // Creamos una Promesa
    return new Promise((resolve, reject) => {

        // Simulamos una operación que tarda 800 milisegundos
        setTimeout(() => {

            // Base de datos de clientes
            const clientes = {

                "C001": {
                    id: "C001",
                    nombre: "Ana García",
                    membresia: "gold",
                    activo: true
                },

                "C002": {
                    id: "C002",
                    nombre: "Luis Torres",
                    membresia: "normal",
                    activo: false
                },

                "C003": {
                    id: "C003",
                    nombre: "María López",
                    membresia: "gold",
                    activo: true
                }
            };

            // Buscamos el cliente por su ID
            const cliente = clientes[id];

            // Si el cliente no existe
            if (!cliente) {

                reject(
                    new Error(`Cliente "${id}" no encontrado en el sistema.`)
                );
            }

            // Si el cliente existe pero está inactivo
            else if (!cliente.activo) {

                reject(
                    new Error(`El cliente "${cliente.nombre}" está inactivo.`)
                );
            }

            // Si todo está correcto
            else {
                resolve(cliente);
            }
        }, 800);
    });
}

// 2. CALCULAR DESCUENTO

function calcularDescuento(cliente, monto) {

    return new Promise((resolve, reject) => {

        // Simulamos una operación que tarda 500 ms
        setTimeout(() => {

            // El monto no puede ser 0 o negativo
            if (monto <= 0) {

                reject(
                    new Error("El monto debe ser mayor que 0.")
                );
                return;
            }

            // Variable para guardar el porcentaje
            let porcentajeDescuento = 0;

            // Si el cliente tiene membresía GOLD
            if (cliente.membresia === "gold") {

                porcentajeDescuento = 20;
            }

            // Si tiene membresía NORMAL
            else if (cliente.membresia === "normal") {

                porcentajeDescuento = 5;
            }

            // Calculamos cuánto dinero se descuenta
            const descuento =
                monto * (porcentajeDescuento / 100);

            // Calculamos el total después del descuento
            const total =
                monto - descuento;

            // Enviamos los resultados
            resolve({
                cliente: cliente,
                montoOriginal: monto,
                porcentajeDescuento:
                    porcentajeDescuento,
                descuento:
                    descuento,
                total:
                    total

            });

        }, 500);

    });
}

// 3. PROCESAR PAGO

function procesarPago(datos) {

    return new Promise((resolve, reject) => {

        // Simulamos el procesamiento del pago
        setTimeout(() => {


            // Límite máximo de una transacción
            const LIMITE_TRANSACCION = 20000000;


            // Comprobamos si el monto original supera el límite
            if (datos.montoOriginal > LIMITE_TRANSACCION) {

                reject(
                    new Error(`La transacción supera el límite permitido de $${LIMITE_TRANSACCION.toLocaleString("es-CO")}.`)
                );

                return;
            }


            // Si no supera el límite, aprobamos el pago
            resolve({

                estado: "APROBADO",

                cliente:
                    datos.cliente.nombre,

                montoPagado:
                    datos.total

            });

        }, 1000);

    });
}

// 4. CADENA DE PROMESAS

// Comenzamos buscando al cliente C001
buscarCliente("C999")

// PRIMER .THEN()

.then(cliente => {

    console.log("CLIENTE ENCONTRADO");

    console.log("ID:", cliente.id);
    console.log("Nombre:", cliente.nombre);
    console.log("Membresía:", cliente.membresia);
    console.log("Activo:", cliente.activo);


    // Pasamos el cliente a la siguiente función
    return calcularDescuento(cliente, 25000000);

})

// SEGUNDO .THEN()

.then(datos => {

    console.log("DESCUENTO CALCULADO");

    console.log(`"Monto original:", $${datos.montoOriginal.toLocaleString("es-CO")}`);

    console.log(`"Descuento:",${datos.porcentajeDescuento}% `);

    console.log(`"Dinero descontado:",$${datos.descuento.toLocaleString("es-CO")}`);

    console.log(`"Total a pagar:",$${datos.total.toLocaleString("es-CO")}`);

    // Pasamos los datos a procesarPago()
    return procesarPago(datos);

})

// TERCER .THEN()

.then(resultado => {

    console.log("PAGO PROCESADO");

    console.log("Estado:", resultado.estado);
    console.log("Cliente:", resultado.cliente);

    console.log(`"Monto pagado:",$${resultado.montoPagado.toLocaleString("es-CO")}`);

})

// .CATCH()

// Si ocurre cualquier error en la cadena,
// llegamos aquí.
.catch(error => { 

    console.log("ERROR");

    console.error(error.message);

});
// Caso 1: buscarCliente("C999"); Linea-168
// Caso 2: BuscarCliente("C001") Linea-168
// Caso 3: return calcularDescuento(cliente, 25000000); linea-183