
import { useState } from "react";

function CalculadoraVista() {
  const [pantalla, setPantalla] = useState("0");
  const [anterior, setAnterior] = useState(null);
  const [operacion, setOperacion] = useState(null);
  const [nuevoNumero, setNuevoNumero] = useState(false);

  const agregarNumero = (numero) => {
    if (nuevoNumero) {
      setPantalla(numero);
      setNuevoNumero(false);
      return;
    }

    setPantalla((actual) =>
      actual === "0" ? numero : actual + numero
    );
  };

  const agregarDecimal = () => {
    if (nuevoNumero) {
      setPantalla("0.");
      setNuevoNumero(false);
      return;
    }

    if (!pantalla.includes(".")) {
      setPantalla(pantalla + ".");
    }
  };

  const seleccionarOperacion = (op) => {
    if (pantalla === "Error") return;

    setAnterior(Number(pantalla));
    setOperacion(op);
    setNuevoNumero(true);
  };

  const calcular = () => {
    if (anterior === null || !operacion) return;

    const actual = Number(pantalla);
    let resultado;

    switch (operacion) {
      case "+":
        resultado = anterior + actual;
        break;
      case "-":
        resultado = anterior - actual;
        break;
      case "×":
        resultado = anterior * actual;
        break;
      case "÷":
        resultado = actual === 0 ? "Error" : anterior / actual;
        break;
      default:
        return;
    }

    setPantalla(
      resultado === "Error"
        ? "Error"
        : String(Number(resultado.toFixed(8)))
    );

    setAnterior(null);
    setOperacion(null);
    setNuevoNumero(true);
  };

  const limpiar = () => {
    setPantalla("0");
    setAnterior(null);
    setOperacion(null);
    setNuevoNumero(false);
  };

  const borrar = () => {
    if (nuevoNumero || pantalla === "Error") return;

    setPantalla((actual) =>
      actual.length > 1 ? actual.slice(0, -1) : "0"
    );
  };

  const botonNumero =
    "bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-lg py-4 text-lg transition";

  const botonOperacion =
    "bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold rounded-lg py-4 text-lg transition";

  return (
    <section className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full max-w-sm">
      <h2 className="font-bold text-xl text-gray-800 mb-5">
        Calculadora
      </h2>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4 text-right">
        <p className="text-sm text-gray-400 h-5">
          {anterior !== null ? `${anterior} ${operacion}` : ""}
        </p>

        <p className="text-3xl font-bold text-gray-800 truncate">
          {pantalla}
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button onClick={limpiar} className="bg-red-100 hover:bg-red-200 text-red-600 font-bold rounded-lg py-4 transition">
          C
        </button>

        <button onClick={borrar} className={botonNumero}>
          ⌫
        </button>

        <button onClick={() => seleccionarOperacion("÷")} className={botonOperacion}>
          ÷
        </button>

        <button onClick={() => seleccionarOperacion("×")} className={botonOperacion}>
          ×
        </button>

        {["7", "8", "9"].map((n) => (
          <button key={n} onClick={() => agregarNumero(n)} className={botonNumero}>
            {n}
          </button>
        ))}

        <button onClick={() => seleccionarOperacion("-")} className={botonOperacion}>
          -
        </button>

        {["4", "5", "6"].map((n) => (
          <button key={n} onClick={() => agregarNumero(n)} className={botonNumero}>
            {n}
          </button>
        ))}

        <button onClick={() => seleccionarOperacion("+")} className={botonOperacion}>
          +
        </button>

        {["1", "2", "3"].map((n) => (
          <button key={n} onClick={() => agregarNumero(n)} className={botonNumero}>
            {n}
          </button>
        ))}

        <button onClick={calcular} className="row-span-2 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold rounded-lg text-xl transition">
          =
        </button>

        <button onClick={() => agregarNumero("0")} className={`${botonNumero} col-span-2`}>
          0
        </button>

        <button onClick={agregarDecimal} className={botonNumero}>
          .
        </button>
      </div>
    </section>
  );
}

export default CalculadoraVista;
