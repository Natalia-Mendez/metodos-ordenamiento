import { useState } from "react";
import { secuencial } from "../busqueda/busquedaLineal";
import { binaria } from "../busqueda/busquedaBinaria";

function Busqueda({ onVolver }: { onVolver: () => void }) {
  const [metodo, setMetodo] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [buscar, setBuscar] = useState("");
  const [resultado, setResultado] = useState<number | null>(null);

  function realizarBusqueda() {
    const arreglo = input.split(",").map(Number);
    const numero = Number(buscar);

    if (metodo === "Lineal") {
      setResultado(secuencial(arreglo, numero));
    }

    if (metodo === "Binaria") {
      setResultado(binaria(arreglo, numero));
    }
  }

  return (
    <>
      <h2>Búsqueda</h2>

      <button onClick={() => setMetodo("Lineal")}>
        Búsqueda Lineal
      </button>

      <button onClick={() => setMetodo("Binaria")}>
        Búsqueda Binaria
      </button>

      {metodo && (
        <>
          <h3>{metodo}</h3>

          <input
            type="text"
            placeholder="Ej: 45,12,78,22,33,9,55"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Número a buscar"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />

          <br />
          <br />

          <button onClick={realizarBusqueda}>
            Buscar
          </button>
        </>
      )}

      <br />
      <br />

      {resultado !== null &&
        (resultado >= 0 ? (
          <p>Resultado: está en el índice {resultado}</p>
        ) : (
          <p>El número no fue encontrado.</p>
        ))}

      <br />

      <button onClick={onVolver}>
        Volver
      </button>
    </>
  );
}

export default Busqueda;