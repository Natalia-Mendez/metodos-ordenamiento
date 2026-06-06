export function burbujaMayor(A: number[]): number[] {
  return A;
}
export function burbujaMenor(A: number[]): number[] {
    const n = A.length;

    // Recorre todo el arreglo varias veces
    for (let i = 0; i < n - 1; i++) {

        // Compara elementos vecinos
        for (let j = 0; j < n - 1 - i; j++) {

            // Si el número de la izquierda es mayor, se intercambian
            if (A[j] > A[j + 1]) {

                // Guarda temporalmente el valor de A[j]
                const temp = A[j];

                // Mueve el número menor hacia la izquierda
                A[j] = A[j + 1];

                // Coloca el número mayor a la derecha
                A[j + 1] = temp;
            }
        }
    }

    // Regresa el arreglo ya ordenado
    return A;
}