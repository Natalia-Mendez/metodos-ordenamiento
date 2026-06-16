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
    <div className="pantalla">
      <h2>Búsqueda</h2>

      {!metodo && (
        <div className="tarjetas-busqueda">
          <button className="tarjeta-azul" onClick={() => setMetodo("Lineal")}>
            <h3>Búsqueda Lineal</h3>
            <p>Busca elemento uno por uno</p>
          </button>

          <button className="tarjeta-naranja" onClick={() => setMetodo("Binaria")}>
            <h3>Búsqueda Binaria</h3>
            <p>Divide y vencerás</p>
          </button>
        </div>
      )}

      {metodo && (
        <div className="formulario">
          <h3>Búsqueda {metodo}</h3>

          <input
            type="text"
            placeholder="Ejemplo: 1,2,3,4,5"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <input
            type="text"
            placeholder="Número a buscar"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />

          <button onClick={realizarBusqueda}>Buscar</button>

          {resultado !== null && (
            <p>
              Resultado:{" "}
              {resultado === -1
                ? "No encontrado"
                : `Encontrado en la posición ${resultado}`}
            </p>
          )}

          <button
            onClick={() => {
              setMetodo(null);
              setInput("");
              setBuscar("");
              setResultado(null);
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

export default Busqueda;