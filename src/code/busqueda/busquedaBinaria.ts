function binaria(A: number[], objetivo: number): number {
    let izq: number = 0;
    let der: number = A.length - 1;
    let medio: number;

    while (izq <= der) {
        medio = Math.floor((izq + der) / 2);

        if (A[medio] === objetivo) {
            return medio;
        } else if (A[medio] < objetivo) {
            izq = medio + 1;
        } else {
            der = medio - 1;
        }
    }

    return -1;
}

export { binaria };