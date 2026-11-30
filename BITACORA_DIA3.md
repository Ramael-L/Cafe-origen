# Bitácora — MiniRetos 9 a 12 (versión I.A. de apoyo)

## MiniReto 9. Las seis fases de resolución

1. **Entender:** entrada, array de ventas con `cliente`; salida, lista sin duplicados de quienes compraron al menos dos veces. Arreglo vacío → `[]`.
2. **Ejemplos:** `[C01,C02,C01] → [C01]`, `[] → []`, `[C01] → []`, `[C01,C01,C01] → [C01]`.
3. **Fuerza bruta:** ciclos `for` anidados comparan cada venta con las siguientes. Comparaciones: n(n−1)/2; además `.includes` puede recorrer los recurrentes.
4. **Optimizar:** recordar quién apareció con dos Sets o contabilizar con Map; consultar clientes en O(1) promedio.
5. **Implementar:** `clientesRecurrentesSet`, `comprasPorCliente`, `clientesRecurrentesMap`.
6. **Probar:** 12 ventas originales y 5.000 generadas, comparar los tres resultados con `sort`; comparar Set y Map en 100.000; medir 1.000, 10.000, 100.000.

**Tiempo y memoria:** versiones optimizadas O(n) esperado en tiempo y O(c) en memoria; el recorrido original es cuadrático o peor por el `includes` interno. Cada medición varía según el computador; resultados actuales: ver `RENDIMIENTO_DIA3.md`.

## MiniReto 10. Complementos y frecuencias

**Catálogo:** ocho productos con los precios del enunciado. Para $87.000, el mapa empieza vacío: $26.000 → faltan $61.000; $42.000 → faltan $45.000; $45.000 → faltan $42.000 y ese precio ya está guardado. Se devuelve Huila 500 g + Sierra 500 g.

**Empates:** producto estrella por ciudad conserva el primero que aparece en las ventas; solo reemplaza cuando la cantidad nueva es estrictamente mayor. Casos borde: vacío → `{}`, cupón sin cliente único → `null`, combo imposible → `null`.

**Complejidades:** `comboRegalo` O(p²) tiempo, O(1) memoria; `comboRegaloMap` O(p) esperado tiempo, O(p) memoria; estrellas y cliente único O(n) esperado tiempo y O(n) memoria en el peor caso.

## MiniReto 11. Ventana deslizante y dos punteros

**Primeras tres ventanas, 7 días, en miles de COP:**

- Días 1–7: 320+410+280+390+510+620+700 = **3.230**.
- Días 2–8: 3.230−320+300 = **3.210**.
- Días 3–9: 3.210−410+290 = **3.090**.

**Resultado:** días 24–30, **3.670** miles de COP, inicio día 24.

**Dos punteros con presupuesto $100.000:** ordenar: 18k, 26k, 35k, 42k, 45k, 79k, 95k, 120k. Se reduce el puntero derecho cuando la suma excede el presupuesto; si cabe, se registra la mejor pareja y se avanza el izquierdo. Mejor par: filtros 18k y Huila 1 kg 79k = **$97.000**.

**Complejidades:** mejorSemanaBruta O(n·k); mejorSemana O(n); parMasCercano O(p log p), incluyendo la ordenación. Copiar el catálogo evita mutarlo.

## MiniReto 12. Cierre v1.0

Reporte conserva el resumen, ciudades, unidades y top 3 del Día 1; añade resumen por fecha, recurrentes, estrella, combo, cupón y semana. Se admite `node src/reporte.js 100000`. La serie de 30 días pertenece a otro conjunto de entrada (no se infiere de las ventas aleatorias).

**Pendiente de validación académica:** el enunciado del MiniReto 8 solicita una observación auténtica de un compañero. No se han fabricado esa revisión ni el historial de commits uno por MiniReto.
