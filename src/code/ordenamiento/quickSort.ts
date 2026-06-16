export function quickSort(A: number[]): number[] {
  if (A.length <= 1) {
    return A;
  }

  let pivote = A[0];
  let menores: number[] = [];
  let mayores: number[] = [];

  for (let i = 1; i < A.length; i++) {
    if (A[i] <= pivote) {
      menores.push(A[i]);
    } else {
      mayores.push(A[i]);
    }
  }

  return [
    ...quickSort(menores),
    pivote,
    ...quickSort(mayores),
  ];
}