// MiniReto 10: búsqueda de complementos y conteo de frecuencias.
const { normalizarCiudad } = require('./analitica');

// Fuerza bruta: pruebo cada pareja posible. O(n²).
function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

// Optimización: busco en Map el precio que hace falta. O(n) promedio.
function comboRegaloMap(catalogo, valor) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const faltante = valor - producto.precio;
    if (vistos.has(faltante)) return [vistos.get(faltante), producto];
    vistos.set(producto.precio, producto);
  }
  return null;
}

// Empate: gana el producto que apareció primero en esa ciudad.
function productoEstrellaPorCiudad(ventas) {
  const ciudades = new Map();
  for (const venta of ventas) {
    const claveCiudad = normalizarCiudad(venta.ciudad);
    if (!ciudades.has(claveCiudad)) {
      ciudades.set(claveCiudad, { nombre: venta.ciudad.trim(), productos: new Map() });
    }
    const grupo = ciudades.get(claveCiudad);
    const cuenta = grupo.productos.get(venta.producto) || 0;
    grupo.productos.set(venta.producto, cuenta + 1);
  }
  const resultado = {};
  for (const grupo of ciudades.values()) {
    let mejorProducto = null;
    let mejorCantidad = 0;
    for (const [producto, cantidad] of grupo.productos) {
      if (cantidad > mejorCantidad) {
        mejorProducto = producto;
        mejorCantidad = cantidad;
      }
    }
    resultado[grupo.nombre] = { producto: mejorProducto, apariciones: mejorCantidad };
  }
  return resultado;
}

// Dos recorridos: primero contamos y luego buscamos el primer cliente con una compra.
function primerClienteUnico(ventas) {
  const veces = new Map();
  for (const venta of ventas) {
    veces.set(venta.cliente, (veces.get(venta.cliente) || 0) + 1);
  }
  for (const venta of ventas) {
    if (veces.get(venta.cliente) === 1) return venta.cliente;
  }
  return null;
}

module.exports = { comboRegalo, comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico };
