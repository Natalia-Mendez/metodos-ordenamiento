export function insercion(A: number[]): number[] {
  for (let i = 1; i < A.length; i++) {
    let clave = A[i];
    let j = i - 1;

    while (j >= 0 && A[j] > clave) {
      A[j + 1] = A[j];
      j--;
    }

    A[j + 1] = clave;
  }

  return A;
}