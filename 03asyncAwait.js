//Async \\ Await este concepto es como el azucar sintetico del sincronismo
//para que el codigo asincronico se vea y se piense como codigo sincronico

//Una funcion que contenga async simpre devolvera una promesa
//await pausa la ejecucion solo dentro de esa funcion (no se bloquea el programa)

//funciones asincronicas simuladas
function obtenerproducto(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let productos = {
                pOO1: {
                    id: "POO1",
                    nombre: "Laptop Dell",
                    precio: 4500000,
                },
                pOO2: {
                    id: "POO2",
                    nombre: "Mouse Logitech",
                    precio: 60000,
                },
            };
            let producto = productos[id];

            if (producto) {
                resolve(producto);
            } else {
                reject(new Error(`Producto ${id} no encontrado`));
            }
        }, 2000);
    });
}
//obtener producto utilizando async/await
function cargarDatosProducto(id) {
async function cargarDatosProducto(id) {
    try {
        let producto = await obtenerproducto(id);
        let precioConIVA = Math.round(producto.precio * 1.19);
        return {
            ...producto,
            precioConIVA,
            cargadoEn: new Date().toLocaleString("es-CO")
        };
    } catch (error) {
        console.error(
            `Error al cargarproducto ${id}:`,error.message
        );
        return null;
    }
}
//procesar catalogo
async function procesarCatalogo() {
    console.log("Cargando catalogo...");
    const [prod1, prod2] = Promise.all([
        cargarDatosProducto("POO1"),
        cargarDatosProducto("POO2")
    ]);

    if (prod1) {
        console.log(`${prod1.nombre}: $${prod1.precioConIVA.toLocaleString("es-CO")} (con IVA)`);
    }
    if (prod2) {
        console.log(`${prod2.nombre}: $${prod2.precioConIVA.toLocaleString("es-CO")} (con IVA)`);
    }
    console.log("Catalogo listo..");
}
//Ejecutar catalogo
procesarCatalogo();

//2. Comprar .then() vs async/await
function calcularDescuento(producto) {
return new Promise ({resolve} => {
    setTimeout(() => {
            let descuento = producto.precio *0.15
            let productoDescuento = {
            ...producto,
            descuento,
            precioFinal1: producto.precio - descuento
            };
            resolve(productoDescuento);
        }, 1000);
}
}

function registrarVenta(producto) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                mensaje: "Venta registrada satisfactoriamente",
                producto: producto.nombre,
                total: producto.precioFinal1
            });
        }, 1000);
    });
}
//llamado a las funciones
obtenerproducto("POO1")
.then(p=> calcularDescuento(P))
.then(p => registrarVenta(p))
.then(resultado => console.log(resultado))
.catch(error => console.error(error.message));

async function procesarVenta() {
    try {
        let producto = await obtenerproducto("POO1");
        let conDesc = await calcularDescuento(producto);
        console.log(resultado);
        return resultado;
    } catch (error) {
        console.error("Error al registrar la venta:", error.message);
    }
}
procesarVenta();
//obtenerProducto()->promise