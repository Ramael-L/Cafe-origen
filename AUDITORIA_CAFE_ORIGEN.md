# Auditoría de Café Origen — 30/11/2026

## Repositorio original
Repositorio público: https://github.com/Ramael-L/Cafe-origen. **Se conservó en el mismo repositorio**, sin crear uno alternativo. Antes de los cambios del Día 3, la rama main contenía 13 archivos JavaScript, la bitácora, el README, el informe de rendimiento y la guía del código.

## Semana 1: archivos y estado

| MiniReto | Tema | Evidencia principal | Estado |
|---|---|---|---|
| 1 | Datos y exploración | `src/datos.js`, `src/explorar.js` | Presente; añadida la impresión del último registro |
| 2 | Ciclos y análisis básico | `src/analitica.js` | Presente |
| 3 | map/filter/reduce y agrupación | `src/analitica.js`, `src/verificar.js` | Presente |
| 4 | Reporte v0.1 y depuración | `src/reporte.js`, `bitacora.md` | Base presente; añadida `ventasDelDia` y reporte de día con/sin ventas |
| 5 | Generación y medición | `src/generador.js`, `src/medir.js` | Presente |
| 6 | Diagnóstico de recurrentes lentos | `src/recurrentes.js`, `src/medir-recurrentes.js` | Presente |
| 7 | Comparación memoria/tiempo | `src/ciudades.js`, `src/probar-ciudades.js` | Presente |
| 8 | Informe técnico | `RENDIMIENTO.md` | Presente; **la revisión por un compañero sigue pendiente de evidencia auténtica** |
| 9 | Optimización Set/Map | `src/optimizar-recurrentes.js`, `src/medir-dia3.js` | Implementado y probado |
| 10 | Combos y frecuencias | `src/catalogo.js`, `src/comercial.js` | Implementado y probado |
| 11 | Ventana deslizante y dos punteros | `src/semana.js`, `src/medir-semana.js` | Implementado y probado |
| 12 | Reporte integrado v1.0 | `src/reporte.js`, `src/medir-versiones.js`, `src/pruebas-dia3.js` | Implementado y probado |

## Pruebas y ejecución

Durante la preparación se ejecutaron **16 pruebas** con los 12 registros originales, 5.000 y 100.000 ventas generadas, combinaciones de regalo, ventana de siete días, dos punteros y reporte. Los resultados se obtuvieron en una **copia local compatible** con las exportaciones del repositorio. Las pruebas deben repetirse al clonar el GitHub publicado: no se ha ejecutado una compilación remota por GitHub Actions.

Comandos desde la raíz:
```bash
node src/explorar.js
node src/verificar.js
node src/pruebas-dia3.js
node src/medir-dia3.js
node src/medir-semana.js
node src/medir-versiones.js
node src/reporte.js
node src/reporte.js 100000
```

El reporte v1.0 usa los recurrentes optimizados con Set. No ejecuta la función cuadrática del Día 2 con 100.000 ventas. Consulta `RENDIMIENTO_DIA3.md` para resultados de rendimiento y `GUIA_DIA3.md` para estudiar los métodos.

## Evidencia que no debe inventarse

- Revisión auténtica del informe por un compañero (MiniReto 8).
- Velocidades garantizadas para todos los equipos: las mediciones varían.
- Estado de los cambios locales todavía no subidos por el estudiante: GitHub solo muestra lo publicado.
- En Patitas Motor, el Día 2 está respaldado por el mapa de ejercicios y guía previa, no por el enunciado original íntegro.

Esta auditoría es una fotografía del contenido **publicado**, no una certificación de la calificación del profesor.
