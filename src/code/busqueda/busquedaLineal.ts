export function secuencial(A: number[], objetivo: number): number {
    const N = A.length;
    let i: number;

    for (i = 0; i < N; i++) {
        if (A[i] === objetivo) {
            return i;
        }
    }

    return -1;
}