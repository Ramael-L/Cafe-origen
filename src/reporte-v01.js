// Referencia para medir el trabajo del reporte v0.1 sin efectos de impresión.
// Contiene las cuatro secciones del reporte que ya existía en el repositorio.
const { totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor } = require('./analitica');
function generarReporte(ventas) {
  const mayor = ventaMayor(ventas);
  const texto = [
    'REPORTE CAFÉ ORIGEN v0.1',
    'RESUMEN GENERAL',
    `Total vendido: ${totalVendido(ventas)}`,
    `Unidades vendidas: ${unidadesVendidas(ventas)}`,
    `Ticket promedio: ${ticketPromedio(ventas)}`,
    `Venta mayor: ${mayor ? mayor.cantidad * mayor.precio : 0}`,
    'VENTAS POR CIUDAD', JSON.stringify(totalPorCiudad(ventas)),
    'UNIDADES POR PRODUCTO', JSON.stringify(unidadesPorProducto(ventas)),
    'TOP 3 PRODUCTOS', JSON.stringify(topProductosPorValor(ventas, 3))
  ];
  return texto.join('\n');
}
module.exports = { generarReporte };
