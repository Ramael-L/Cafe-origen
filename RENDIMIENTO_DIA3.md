# Evidencia de rendimiento — Café Origen v1.0 (Día 3)

**Fecha de prueba:** 30 de noviembre de 2026. Las siguientes cifras son mediciones **reales en un entorno Node.js de pruebas** con el formato de entradas y exportaciones del repositorio GitHub, no tiempos inventados. Cada ejecución genera arreglos nuevos aleatorios: las cifras cambiarán con el equipo y la corrida. Las pruebas del código publicado en GitHub deben repetirse después de la publicación.

## MiniReto 9 — Coste de encontrar clientes recurrentes

```text
┌─────────┬────────┬────────────────┬───────┬───────┐
│ (index) │ ventas │ originalMs     │ setMs │ mapMs │
├─────────┼────────┼────────────────┼───────┼───────┤
│ 0       │ 1000   │ 5.97           │ 0.23  │ 0.34  │
│ 1       │ 10000  │ 303.18         │ 1.98  │ 1.91  │
│ 2       │ 100000 │ 'No ejecutada' │ 16.42 │ 17.14 │
└─────────┴────────┴────────────────┴───────┴───────┘
Clientes recurrentes distintos de la muestra: 3
```

La versión cuadrática se omite en 100.000 para evitar cargas innecesarias. Set y Map realizan recorridos lineales esperados con memoria adicional proporcional al número de clientes.

## MiniReto 11 — Comparación de semanas

```text
┌─────────┬───────────────────────┬─────────┬───────────┬────────────────────────────────────┐
│ (index) │ datos                 │ brutaMs │ ventanaMs │ resultado                          │
├─────────┼───────────────────────┼─────────┼───────────┼────────────────────────────────────┤
│ 0       │ 'septiembre (30)'     │ 0.062   │ 0.033     │ '{"diaInicio":24,"total":3670}'    │
│ 1       │ 'simulados (100.000)' │ 2.048   │ 1.208     │ '{"diaInicio":95166,"total":6406}' │
└─────────┴───────────────────────┴─────────┴───────────┴────────────────────────────────────┘
```

Con `k=7` constante, ambas funciones crecen linealmente respecto a los días, pero la fuerza bruta hace aproximadamente siete sumas por posición en vez de actualizar la suma.

## MiniReto 12 — Reportes v0.1 y v1.0

```text
Mediciones locales: dependen del equipo y de los datos generados
┌─────────┬────────┬──────────────┬──────────────┬───────────────────────┬──────────────────┐
│ (index) │ ventas │ reporteV01Ms │ reporteV10Ms │ recurrentesOriginalMs │ recurrentesSetMs │
├─────────┼────────┼──────────────┼──────────────┼───────────────────────┼──────────────────┤
│ 0       │ 10000  │ 33.15        │ 42.72        │ 281.29                │ 0.78             │
│ 1       │ 100000 │ 247.49       │ 304.84       │ 'No se ejecuta'       │ 13.01            │
└─────────┴────────┴──────────────┴──────────────┴───────────────────────┴──────────────────┘
```

**Interpretación rigurosa:** el reporte v1.0 hace **más análisis** que el de cuatro secciones v0.1. Por ello, su tiempo total no necesariamente es menor: la mejora específica está en sustituir la antigua búsqueda cuadrática de clientes por la versión Set/Map. La referencia v0.1 se reconstruye como generación de texto sin `console.log`, para comparar los cálculos de forma más justa. La búsqueda original con 100.000 ventas no se ejecuta por su costo.

## Prueba de reporte con 100.000 ventas

```text
DUCTO
Molino manual: 37511
Origen Huila 1 kg: 37182
Origen Nariño 250 g: 37885
Origen Huila 500 g: 37549
Origen Sierra 500 g: 38258
Taza de cerámica: 37265
Prensa francesa: 37277
Filtros de papel x100: 37486

4. TOP 3 PRODUCTOS POR VALOR
Molino manual: $4.501.320.000
Prensa francesa: $3.541.315.000
Origen Huila 1 kg: $2.937.378.000

5. RESUMEN POR DÍA
2026-09-04: 3488 registros, $608.930.000, ticket $174.578,56
2026-09-30: 3275 registros, $563.777.000, ticket $172.145,65

6. CLIENTES RECURRENTES (Set)
26.724 clientes: C30977, C25870, C25645, C18086, C3705, C7663, C18770, C21708, C12286, C7561...

7. PRODUCTO ESTRELLA POR CIUDAD (Map)
Medellín: Origen Nariño 250 g (3231 ventas)
Pereira: Origen Huila 500 g (3187 ventas)
Cali: Origen Sierra 500 g (3272 ventas)
Bogotá: Molino manual (3235 ventas)

8. COMBO DE REGALO ($87.000)
Origen Huila 500 g + Origen Sierra 500 g = $87.000

9. PRIMER CLIENTE CON UNA SOLA COMPRA
C27474

10. MEJOR SEMANA DEL EJEMPLO DE SEPTIEMBRE
Desde el día 24: $3.670.000

Tiempo del reporte: 329.17 ms
Verificación: OK (sin NaN, sin undefined, sin ciudades repetidas)
```

El reporte v1.0 no invoca funciones cuadráticas sobre las ventas. Sí ordena productos para el ranking (complejidad O(p log p) sobre número de tipos de producto). Se conserva también el análisis de espacio y la tabla de funciones nuevas en `RENDIMIENTO.md`.
