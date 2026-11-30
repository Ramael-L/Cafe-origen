# Guía para comprender el Día 3 de Café Origen

**Ruta sugerida:** comienza ejecutando `node src/pruebas-dia3.js`, abre los archivos en orden y explica cada función sin ver su contenido antes de consultar sus comentarios.

## MiniReto 9 — Clientes recurrentes

- `Set` almacena clientes sin duplicados. `.has(x)` pregunta si ya apareció y `.add(x)` recuerda el elemento. Dos Sets separan «vistos» y «recurrentes».
- `Map` asocia un cliente con su cantidad de compras. `.get(x)` consulta el conteo y `.set(x,n)` lo actualiza. Una segunda pasada permite identificar los conteos mayores que 1.
- Antes: dos ciclos anidados comparan parejas, O(n²) comparaciones; el `.includes` interno puede aumentar el costo aún más en el peor caso.
- Después: una pasada con Set o Map, tiempo O(n) *esperado*, espacio O(c), donde c es el número de clientes diferentes.

## MiniReto 10 — Combos y frecuencias

- `comboRegalo` recorre cada par de productos distintos; costo O(p²).
- `comboRegaloMap` calcula «lo que falta»: `valor - producto.precio`. Si ese precio ya está en el Map, devuelve la pareja; O(p) esperado y O(p) de espacio.
- `productoEstrellaPorCiudad` anida Maps conceptualmente (ciudad → producto → frecuencia), pero visita cada venta una vez: O(n) esperado; empates se resuelven por el producto que aparezca primero.
- `primerClienteUnico` necesita saber quién solo aparece una vez **en todo el historial**: cuenta primero y busca después. Dos pasadas O(n), no O(n²).

## MiniReto 11 — Ventanas y dos punteros

- Ventana: suma la primera serie de k días. En vez de repetir la suma entera en cada desplazamiento, **resta el día saliente y suma el entrante**. O(n) vs O(n·k).
- Dos punteros: ordena los productos por precio, toma uno barato y uno caro, y acerca los punteros según se supere o no el presupuesto. El ordenamiento cuesta O(p log p); el recorrido, O(p).

## MiniReto 12 — Integración

- `require` importa funciones; `module.exports` decide qué funciones se pueden importar.
- `process.argv[2]` permite ingresar una cantidad de ventas por consola.
- `generarReporte` usa solo las versiones optimizadas para procesar registros grandes; incluye prueba de «día sin ventas», evitando `NaN`.

## Preguntas para comprobar comprensión

1. ¿Por qué un Set no puede indicar directamente cuántas veces compró C01?
2. ¿Qué ventaja tiene `Map` frente a comparar todos los productos por parejas?
3. ¿Qué cambia entre un `return` de un par y devolver `null`?
4. ¿Por qué una ventana deslizante deja de sumar k elementos cada vez?
5. ¿Por qué se ordena una **copia** del catálogo en `parMasCercano`?
6. Si los datos tienen 100.000 ventas, ¿qué función no debes ejecutar sobre ese volumen y por qué?
7. ¿Qué significan O(n) en tiempo y O(n) en espacio? ¿Por qué pueden coexistir?
8. ¿Cómo ejecutarías 100.000 ventas sin modificar `src/datos.js`?
