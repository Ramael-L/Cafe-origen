// Pruebas fáciles de leer: lanzar con node src/pruebas-dia3.js
const assert = require('node:assert/strict');
const ventas = require('./datos');
const { generarVentas: generarVentasNo } = require('./generador');
const { clientesRecurrentes } = require('./recurrentes');
const { clientesRecurrentesSet, clientesRecurrentesMap, comprasPorCliente } = require('./optimizar-recurrentes');
const { catalogo } = require('./catalogo');
const { comboRegalo, comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico } = require('./comercial');
const { ventasDiarias, mejorSemana, mejorSemanaBruta, parMasCercano } = require('./semana');
const { generarReporte } = require('./reporte');
const { ventasDelDia } = require('./analitica');

const pruebas = [];
function prueba(nombre, accion) {
  accion();
  pruebas.push(nombre);
  console.log('OK:', nombre);
}
function mismosClientes(datos) {
  const ordenar = lista => [...lista].sort();
  assert.deepEqual(ordenar(clientesRecurrentes(datos)), ordenar(clientesRecurrentesSet(datos)));
  assert.deepEqual(ordenar(clientesRecurrentes(datos)), ordenar(clientesRecurrentesMap(datos)));
}
function sumaPar(par) { return par ? par[0].precio + par[1].precio : 0; }

prueba('Las 3 versiones de clientes coinciden con Día 1', () => {
  mismosClientes(ventas);
  assert.deepEqual(clientesRecurrentesSet(ventas).sort(), ['C01', 'C02', 'C03']);
});
prueba('Las 3 versiones coinciden con 5000 ventas', () => mismosClientes(generarVentasNo(5000)));
prueba('Set y Map coinciden con 100000 ventas', () => {
  const datos = generarVentasNo(100000);
  assert.deepEqual(clientesRecurrentesSet(datos).sort(), clientesRecurrentesMap(datos).sort());
});
prueba('Map cuenta correctamente las compras', () => assert.equal(comprasPorCliente(ventas).get('C01'), 3));
prueba('Combos válidos de 87000 y 61000', () => {
  for (const valor of [87000, 61000]) {
    assert.equal(sumaPar(comboRegalo(catalogo, valor)), valor);
    assert.equal(sumaPar(comboRegaloMap(catalogo, valor)), valor);
  }
});
prueba('Combo sin solución devuelve null', () => assert.equal(comboRegaloMap(catalogo, 40000), null));
prueba('Productos estrella: una entrada por ciudad', () => {
  assert.equal(Object.keys(productoEstrellaPorCiudad(ventas)).length, 4);
  assert.deepEqual(productoEstrellaPorCiudad([]), {});
});
prueba('El primer cliente único es C04', () => {
  assert.equal(primerClienteUnico(ventas), 'C04');
  assert.equal(primerClienteUnico([]), null);
});
prueba('Las dos semanas coinciden con los 30 días del reto', () => {
  assert.deepEqual(mejorSemana(ventasDiarias, 7), mejorSemanaBruta(ventasDiarias, 7));
  assert.deepEqual(mejorSemana(ventasDiarias, 7), { diaInicio: 24, total: 3670 });
});
prueba('Ventana deslizante coincide con 100000 días', () => {
  const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
  assert.deepEqual(mejorSemana(dias, 7), mejorSemanaBruta(dias, 7));
});
prueba('Ventana inválida devuelve null', () => {
  assert.equal(mejorSemana([1, 2], 7), null);
  assert.equal(mejorSemana([], 7), null);
});
prueba('Dos punteros: presupuestos de 100000 y 140000', () => {
  assert.equal(sumaPar(parMasCercano(catalogo, 100000)), 97000);
  assert.equal(sumaPar(parMasCercano(catalogo, 140000)), 140000);
});
prueba('Dos punteros: 40000 sin solución', () => assert.equal(parMasCercano(catalogo, 40000), null));
prueba('Orden de catálogo no se modifica', () => {
  const antes = JSON.stringify(catalogo);
  parMasCercano(catalogo, 140000);
  assert.equal(JSON.stringify(catalogo), antes);
});
prueba('Reporte con 100000 ventas y secciones nuevas', () => {
  const reporte = generarReporte(generarVentasNo(100000));
  for (const titulo of ['CLIENTES RECURRENTES', 'PRODUCTO ESTRELLA', 'COMBO DE REGALO', 'CLIENTE CON UNA SOLA COMPRA', 'MEJOR SEMANA']) {
    assert.ok(reporte.includes(titulo));
  }
  assert.ok(!reporte.includes('NaN') && !reporte.includes('undefined'));
});
prueba('Resumen diario: fecha con ventas y fecha vacía', () => {
  const totalAntes = ventas.length;
  assert.equal(ventasDelDia(ventas, '2026-09-04').length, 2);
  assert.deepEqual(ventasDelDia(ventas, '2026-09-30'), []);
  assert.equal(ventas.length, totalAntes);
});
console.log(`\n${pruebas.length} pruebas superadas.`);
