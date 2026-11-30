const { performance } = require('node:perf_hooks');
const { ventasDiarias, mejorSemanaBruta, mejorSemana } = require('./semana');
const diasGrandes = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 900) + 100);
function medir(funcion, dias, k) {
  const inicio = performance.now();
  const resultado = funcion(dias, k);
  return { resultado, ms: +(performance.now() - inicio).toFixed(3) };
}
const filas = [];
for (const [nombre, dias] of [['septiembre (30)', ventasDiarias], ['simulados (100.000)', diasGrandes]]) {
  const bruta = medir(mejorSemanaBruta, dias, 7);
  const ventana = medir(mejorSemana, dias, 7);
  if (JSON.stringify(bruta.resultado) !== JSON.stringify(ventana.resultado)) throw Error('No coinciden');
  filas.push({ datos: nombre, brutaMs: bruta.ms, ventanaMs: ventana.ms, resultado: JSON.stringify(ventana.resultado) });
}
console.table(filas);
