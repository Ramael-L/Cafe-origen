// MiniReto 12: los dos reportes sobre exactamente los mismos datos.
const { performance } = require('node:perf_hooks');
const { generarVentas: generarVentasNo } = require('./generador');
const { generarReporte: v01 } = require('./reporte-v01');
const { generarReporte: v10 } = require('./reporte');
const { clientesRecurrentes } = require('./recurrentes');
const { clientesRecurrentesSet } = require('./optimizar-recurrentes');

function medir(fn) {
  const inicio = performance.now();
  fn();
  return +(performance.now() - inicio).toFixed(2);
}

const filas = [];
for (const n of [10000, 100000]) {
  const datos = generarVentasNo(n);
  filas.push({
    ventas: n,
    reporteV01Ms: medir(() => v01(datos)),
    reporteV10Ms: medir(() => v10(datos)),
    recurrentesOriginalMs: n === 10000 ? medir(() => clientesRecurrentes(datos)) : 'No se ejecuta',
    recurrentesSetMs: medir(() => clientesRecurrentesSet(datos)),
  });
}
console.log('Mediciones locales: dependen del equipo y de los datos generados');
console.table(filas);
