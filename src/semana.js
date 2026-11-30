// MiniReto 11: los totales diarios del enunciado (en miles de pesos).
const ventasDiarias = [
  320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370,
];

// Fuerza bruta: vuelve a sumar todos los días de cada ventana. O(n*k).
function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;
  let maximo = -Infinity;
  let inicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) suma += dias[j];
    if (suma > maximo) {
      maximo = suma;
      inicio = i;
    }
  }
  return { diaInicio: inicio + 1, total: maximo };
}

// Ventana deslizante: resto el que sale y sumo el que entra. O(n).
function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];
  let maximo = suma;
  let inicio = 0;
  for (let i = k; i < dias.length; i++) {
    suma = suma - dias[i - k] + dias[i];
    if (suma > maximo) {
      maximo = suma;
      inicio = i - k + 1;
    }
  }
  return { diaInicio: inicio + 1, total: maximo };
}

// Ordenamos una copia y movemos dos punteros. O(n log n) con ordenamiento eficiente.
function parMasCercano(precios, presupuesto) {
  if (precios.length < 2) return null;
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;
  let mejorTotal = -Infinity;

  while (izquierda < derecha) {
    const total = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (total <= presupuesto) {
      if (total > mejorTotal) {
        mejorTotal = total;
        mejor = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda++;
    } else {
      derecha--;
    }
  }
  return mejor;
}

module.exports = { ventasDiarias, mejorSemanaBruta, mejorSemana, parMasCercano };
