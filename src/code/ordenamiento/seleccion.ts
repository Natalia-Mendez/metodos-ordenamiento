export function seleccion(A: number[]): number[] {
  for (let i = 0; i < A.length - 1; i++) {
    let menor = i;

    for (let j = i + 1; j < A.length; j++) {
      if (A[j] < A[menor]) {
        menor = j;
      }
    }

    let aux = A[i];
    A[i] = A[menor];
    A[menor] = aux;
  }

  return A;
}