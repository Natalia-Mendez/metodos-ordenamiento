export function mergeSort(A: number[]): number[] {
  if (A.length <= 1) {
    return A;
  }

  let mitad = Math.floor(A.length / 2);

  let izquierda = mergeSort(A.slice(0, mitad));
  let derecha = mergeSort(A.slice(mitad));

  let resultado: number[] = [];

  while (izquierda.length && derecha.length) {
    if (izquierda[0] < derecha[0]) {
      resultado.push(izquierda.shift()!);
    } else {
      resultado.push(derecha.shift()!);
    }
  }

  return resultado.concat(izquierda, derecha);
}