// Café Origen v1.0 — MiniReto 12. El código anterior se conservó como
// referencia separada en src/reporte-v01.js para las mediciones.
const ventasOriginales = require('./datos');
const { generarVentas } = require('./generador');
const { totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, normalizarCiudad, ventasDelDia }
  = require('./analitica');
const { clientesRecurrentesSet } = require('./optimizar-recurrentes');
const { catalogo } = require('./catalogo');
const { comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico }
  = require('./comercial');
const { ventasDiarias, mejorSemana } = require('./semana');

function pesos(numero) {
  return '$' + Number(numero).toLocaleString('es-CO', {maximumFractionDigits: 2});
}

function generarReporte(ventas) {
  const total = totalVendido(ventas);
  const mayor = ventaMayor(ventas);
  const ciudades = totalPorCiudad(ventas);
  const unidades = unidadesPorProducto(ventas);
  const top3 = topProductosPorValor(ventas, 3);
  const recurrentes = clientesRecurrentesSet(ventas);
  const estrellas = productoEstrellaPorCiudad(ventas);
  const combo = comboRegaloMap(catalogo, 87000);
  const unico = primerClienteUnico(ventas);
  const semana = mejorSemana(ventasDiarias, 7);
  const lineas = [
    'REPORTE CAFÉ ORIGEN · v1.0',
    '\n1. RESUMEN GENERAL',
    `Registros: ${ventas.length.toLocaleString('es-CO')}`,
    `Total vendido: ${pesos(total)}`,
    `Unidades vendidas: ${unidadesVendidas(ventas)}`,
    `Ticket promedio: ${pesos(ticketPromedio(ventas))}`,
    `Venta mayor: ${mayor ? `${mayor.producto} (${pesos(mayor.cantidad * mayor.precio)})` : 'Sin ventas'}`,
    '\n2. VENTAS POR CIUDAD'
  ];
  for (const [ciudad, valor] of Object.entries(ciudades)) {
    lineas.push(`${ciudad}: ${pesos(valor)}`);
  }
  if (Object.keys(ciudades).length === 0) lineas.push('Sin datos');
  lineas.push('\n3. UNIDADES POR PRODUCTO');
  for (const [producto, cantidad] of Object.entries(unidades)) {
    lineas.push(`${producto}: ${cantidad}`);
  }
  if (Object.keys(unidades).length === 0) lineas.push('Sin datos');
  lineas.push('\n4. TOP 3 PRODUCTOS POR VALOR');
  for (const producto of top3) lineas.push(`${producto.producto}: ${pesos(producto.total)}`);
  if (top3.length === 0) lineas.push('Sin datos');

  // Comprobación de días con y sin ventas, requisito del Día 1 que
  // faltaba en la versión publicada del reporte.
  lineas.push('\n5. RESUMEN POR DÍA');
  for (const fecha of ['2026-09-04', '2026-09-30']) {
    const delDia = ventasDelDia(ventas, fecha);
    lineas.push(`${fecha}: ${delDia.length} registros, ${pesos(totalVendido(delDia))}, ticket ${pesos(ticketPromedio(delDia))}`);
  }

  lineas.push('\n6. CLIENTES RECURRENTES (Set)');
  lineas.push(recurrentes.length
    ? `${recurrentes.length.toLocaleString('es-CO')} clientes: ${recurrentes.slice(0, 10).join(', ')}${recurrentes.length > 10 ? '...' : ''}`
    : 'Ninguno');
  lineas.push('\n7. PRODUCTO ESTRELLA POR CIUDAD (Map)');
  for (const [ciudad, info] of Object.entries(estrellas)) {
    lineas.push(`${ciudad}: ${info.producto} (${info.apariciones} ventas)`);
  }
  if (Object.keys(estrellas).length === 0) lineas.push('Sin datos');
  lineas.push('\n8. COMBO DE REGALO ($87.000)');
  lineas.push(combo ? `${combo[0].producto} + ${combo[1].producto} = ${pesos(combo[0].precio + combo[1].precio)}` : 'Sin combinación');
  lineas.push('\n9. PRIMER CLIENTE CON UNA SOLA COMPRA');
  lineas.push(unico || 'Ninguno');
  lineas.push('\n10. MEJOR SEMANA DEL EJEMPLO DE SEPTIEMBRE');
  lineas.push(semana ? `Desde el día ${semana.diaInicio}: ${pesos(semana.total * 1000)}` : 'Sin datos');
  return lineas.join('\n');
}

function revisarReporte(texto, ventas) {
  const problemas = [];
  if (texto.includes('NaN')) problemas.push('El reporte contiene NaN');
  if (texto.includes('undefined')) problemas.push('El reporte contiene undefined');
  const ciudades = Object.keys(totalPorCiudad(ventas)).map(ciudad => normalizarCiudad(ciudad));
  if (new Set(ciudades).size !== ciudades.length) problemas.push('Ciudades duplicadas');
  return problemas;
}

if (require.main === module) {
  const arg = process.argv[2];
  let datos = ventasOriginales;
  if (arg !== undefined) {
    if (!/^\d+$/.test(arg) || !Number.isSafeInteger(Number(arg)) || Number(arg) > 1000000) {
      console.error('Indica un número de ventas entre 0 y 1.000.000.');
      process.exitCode = 1;
    } else datos = generarVentas(Number(arg));
  }
  if (process.exitCode !== 1) {
    const inicio = performance.now();
    const texto = generarReporte(datos);
    const tiempo = performance.now() - inicio;
    console.log(texto);
    console.log(`\nTiempo del reporte: ${tiempo.toFixed(2)} ms`);
    const problemas = revisarReporte(texto, datos);
    if (problemas.length) {
      console.error('Errores detectados:', problemas);
      process.exitCode = 1;
    } else console.log('Verificación: OK (sin NaN, sin undefined, sin ciudades repetidas)');
  }
}
module.exports = { generarReporte, revisarReporte };
