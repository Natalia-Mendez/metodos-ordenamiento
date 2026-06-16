export function binaria(
  A: number[],
  objetivo: number
): number {

  let izq = 0;
  let der = A.length - 1;

  while (izq <= der) {
    let medio = Math.floor((izq + der) / 2);

    if (A[medio] === objetivo) {
      return medio;
    }

    if (A[medio] < objetivo) {
      izq = medio + 1;
    } else {
      der = medio - 1;
    }
  }

  return -1;
}