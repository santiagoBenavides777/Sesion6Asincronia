// EJERCICIO 2
// INICIALIZACIÓN ASÍNCRONA - StoreApp

// 1. CARGAR PRODUCTOS

function cargarProductos() {

    return new Promise((resolve, reject) => {

        // Simulamos una carga que tarda 1000 ms
        setTimeout(() => {

            const productos = [
                {
                    id: 1,
                    nombre: "Laptop",
                    precio: 2500000
                },
                {
                    id: 2,
                    nombre: "Mouse",
                    precio: 80000
                },
                {
                    id: 3,
                    nombre: "Teclado",
                    precio: 150000
                }
            ];

            // La carga fue exitosa
            resolve(productos);

        }, 1000);

    });
}

// 2. CARGAR CLIENTES

function cargarClientes() {

    return new Promise((resolve, reject) => {

        // Simulamos una carga que tarda 1500 ms
        setTimeout(() => {

            const clientes = [
                {
                    id: "C001",
                    nombre: "Ana García"
                },
                {
                    id: "C002",
                    nombre: "Luis Torres"
                },
                {
                    id: "C003",
                    nombre: "María López"
                }
            ];

            // La carga fue exitosa
            resolve(clientes);

        }, 1500);

    });
}

// 3. CARGAR CONFIGURACIÓN

function cargarConfiguracion() {

    return new Promise((resolve, reject) => {

        // Simulamos una carga que tarda 800 ms
        setTimeout(() => {

            // Simulamos un error
            reject(
                new Error("No se pudo cargar la configuración.")
            );

        }, 800);

    });
}

// 4. INICIALIZAR LA APLICACIÓN

async function inicializarApp() {

    console.log("INICIANDO STOREAPP");

    console.log("\nCargando datos...\n");


    // Ejecutamos las tres cargas al mismo tiempo
    const resultados = await Promise.allSettled([

        cargarProductos(),
        cargarClientes(),
        cargarConfiguracion()
    ]);

    // 5. REVISAR LOS RESULTADOS

    console.log("RESULTADOS DE LA CARGA");

    // Resultado de productos
    if (resultados[0].status === "fulfilled") {

        console.log("\n Productos cargados correctamente:");

        console.log(resultados[0].value);

    } else {

        console.log("\n Error cargando productos:");

        console.log(resultados[0].reason.message);
    }

    // Resultado de clientes
    if (resultados[1].status === "fulfilled") {

        console.log("\n Clientes cargados correctamente:");

        console.log(resultados[1].value);
    } else {
        console.log("\n Error cargando clientes:");
        console.log(resultados[1].reason.message);
    }


    // Resultado de configuración
    if (resultados[2].status === "fulfilled") {
        console.log("\n Configuración cargada correctamente:");
        console.log(resultados[2].value);
    } else {
        console.log("\n Error cargando configuración:");
        console.log(resultados[2].reason.message);
    }

    // 6. FINALIZAR

    console.log("STOREAPP INICIALIZADA");
}

// 7. EJECUTAR LA APLICACIÓN

inicializarApp();