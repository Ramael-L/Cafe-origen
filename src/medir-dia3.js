// MiniReto 9: compara tiempos (en milisegundos) con el mismo arreglo.
const { performance } = require('node:perf_hooks');
const { generarVentas: generarVentasNo } = require('./generador');
const { clientesRecurrentes } = require('./recurrentes');
const { clientesRecurrentesSet, clientesRecurrentesMap } = require('./optimizar-recurrentes');

function medir(funcion, ventas) {
  const inicio = performance.now();
  funcion(ventas);
  return +(performance.now() - inicio).toFixed(2);
}
const filas = [];
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentasNo(n);
  filas.push({
    ventas: n,
    originalMs: n <= 10000 ? medir(clientesRecurrentes, datos) : 'No ejecutada',
    setMs: medir(clientesRecurrentesSet, datos),
    mapMs: medir(clientesRecurrentesMap, datos),
  });
}
console.table(filas);
// .size indica cuántos valores distintos tiene un Set.
const ventas = require('./datos');
const clientes = new Set(clientesRecurrentesSet(ventas));
console.log('Clientes recurrentes distintos de la muestra:', clientes.size);
