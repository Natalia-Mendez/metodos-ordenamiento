import { useState } from "react";

import { burbujaMenor } from "../ordenamiento/burbujaMenor";
import { burbujaMayor } from "../ordenamiento/burbujaMayor";
import { seleccion } from "../ordenamiento/seleccion";
import { insercion } from "../ordenamiento/insercion";
import { quickSort } from "../ordenamiento/quickSort";
import { mergeSort } from "../ordenamiento/mergeSort";

function Ordenamiento({ onVolver }: { onVolver: () => void }) {
  const [metodo, setMetodo] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [resultado, setResultado] = useState<number[]>([]);

  function ordenar() {
    const arreglo = input.split(",").map(Number);

    if (metodo === "Burbuja Menor") setResultado(burbujaMenor(arreglo));
    if (metodo === "Burbuja Mayor") setResultado(burbujaMayor(arreglo));
    if (metodo === "Selección") setResultado(seleccion(arreglo));
    if (metodo === "Inserción") setResultado(insercion(arreglo));
    if (metodo === "Quick Sort") setResultado(quickSort(arreglo));
    if (metodo === "Merge Sort") setResultado(mergeSort(arreglo));
  }

  return (
    <div className="pantalla">
      <h2>Ordenamiento</h2>

      {!metodo && (
        <div className="tarjetas">
          <button className="tarjeta azul" onClick={() => setMetodo("Burbuja Menor")}>
            <h3>Burbuja Menor</h3>
            
          </button>

          <button className="tarjeta naranja" onClick={() => setMetodo("Burbuja Mayor")}>
            <h3>Burbuja Mayor</h3>
          </button>

          <button className="tarjeta verde" onClick={() => setMetodo("Selección")}>
            <h3>Selección</h3>
          </button>

          <button className="tarjeta morada" onClick={() => setMetodo("Inserción")}>
            <h3>Inserción</h3>
          </button>

          <button className="tarjeta roja" onClick={() => setMetodo("Quick Sort")}>
            <h3>Quick Sort</h3>
          </button>

          <button className="tarjeta celeste" onClick={() => setMetodo("Merge Sort")}>
            <h3>Merge Sort</h3>
          </button>
        </div>
      )}

      {metodo && (
        <div className="caja">
          <h3>{metodo}</h3>

          <input
            type="text"
            placeholder="Ej: 5,3,8,1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="boton" onClick={ordenar}>
            Ordenar
          </button>

          {resultado.length > 0 && (
            <p>Resultado: {resultado.join(", ")}</p>
          )}

          <button
            className="volver"
            onClick={() => {
              setMetodo(null);
              setResultado([]);
              setInput("");
            }}
          >
            Elegir otro método
          </button>
        </div>
      )}

      <button className="volver" onClick={onVolver}>
        Volver
      </button>
    </div>
  );
}

export default Ordenamiento;