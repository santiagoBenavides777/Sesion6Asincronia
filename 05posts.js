async function obtenerDatosAPI(params) {
    try {
        let respuesta = await fetch(params);

        if (!respuesta.ok) {
            throw new Error(`HTTP ${respuesta.status}`);
        }

        let datos = await respuesta.json();
        return datos;

    } catch (error) {
        console.error("Error al obtener los datos: ", error.message);
        return null;
    }
}

async function cargarUsuariosPublicos() {
    console.log("Cargar usuarios de internet...");

    let usuarios = await obtenerDatosAPI(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!usuarios) {
        console.log("No se pudieron cargar los usuarios");
        return;
    }

    console.log(`Se cargaron ${usuarios.length} usuarios:`);

    usuarios.slice(0, 3).forEach(u => {
        console.log(`${u.name} - ${u.email}`);
    });
}

cargarUsuariosPublicos();