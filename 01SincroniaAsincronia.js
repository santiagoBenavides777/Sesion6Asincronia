//Diferencia en Js de codigo sincrono y asincrono
//Sincronico al mismo tiempo asincronico a tiempo despues
//1. muestra codigo sincronico
console.log("1. Inicio");
console.log("2. Medio");
console.log("3. Final");
//2. muestra codigo asincronico
console.log("1. Codigo asincronico");
//SetTimeout simula un tiempo en espera o tardio ejemplo respuesta servidor
etTimeout(() => {
    console.log("2. Este mensaje llega despues de 3 segundos");
}, 0);
console.log("4. Linea que se ejecuta antes que el contenido en setTimeout");