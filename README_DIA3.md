# Café Origen — Día 3 completo (MiniRetos 9 a 12)

Se añaden archivos de Día 3 **sin borrar los Días 1 y 2**. El repositorio original sigue siendo `Cafe-origen`.

## Uso

Desde la raíz del repositorio, con Node.js 18 o posterior:

```bash
node src/pruebas-dia3.js
node src/medir-dia3.js
node src/medir-semana.js
node src/medir-versiones.js
node src/reporte.js
node src/reporte.js 100000
```

## MiniRetos

- **9:** `optimizar-recurrentes.js` (Set y Map); versión original queda en `recurrentes.js`.
- **10:** `catalogo.js` y `comercial.js`; combos por pares y Map, estrellas por ciudad y cliente único.
- **11:** `semana.js`; fuerza bruta y ventana deslizante, dos punteros para el presupuesto.
- **12:** `reporte.js` v1.0 y `medir-versiones.js`, comparación de la versión anterior con la ampliada.

## Archivos importantes

El reporte conserva las cuatro secciones originales y añade resumen por día, clientes recurrentes, producto estrella, combo, cliente para cupón y mejor semana. Las cifras de **mejor semana** corresponden a la serie de 30 días dada por el profesor, no a los registros generados.

Para estudiar cada línea, consulta `GUIA_DIA3.md`. Las trazas y la tabla se recogen en `BITACORA_DIA3.md` y `RENDIMIENTO_DIA3.md`.

**Conservación:** el código original anterior de `src/reporte.js` se reemplaza únicamente para integrar el Día 3; sus cuatro análisis se reproducen en `src/reporte-v01.js` como referencia de medición. La implementación no finge un commit histórico por cada MiniReto. La revisión real por un compañero no se inventa.
