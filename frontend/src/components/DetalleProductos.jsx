import { useState } from "react";

function DetalleProductos() {
  const [precios, setPrecios] = useState({
    X18: "20500",
    X30: "30000",
    X36: "35000",
    X60: "55000",
    X70: "65000",
  });

  const presentaciones = ["X18", "X30", "X36", "X60", "X70"];

  return (
    <div className="w-100">
      <section className="bg-white w-full min-h-[500px] rounded-xl border border-gray-200 shadow-md overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-bold text-xl text-gray-800">
            Barfy Gruesas 69grs
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Precio en efectivo por presentación
          </p>
        </div>

        <div className="p-3">
          {presentaciones.map((presentacion) => (
            <div
              key={presentacion}
              className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
            >
              <span className="font-bold text-gray-800 text-xl">
                {presentacion}
              </span>

              <input
                type="number"
                value={precios[presentacion]}
                onChange={(e) =>
                  setPrecios({
                    ...precios,
                    [presentacion]: e.target.value,
                  })
                }
                className="border border-gray-200 rounded-lg w-36 px-2 py-1 font-bold text-xl text-[oklch(66.6%_0.179_58.318)] outline-none focus:border-orange-400"
              />
            </div>
          ))}
        </div>
        <section className="p-8 ">
          <div className="bg-[#FDE8DA] p-3 rounded-md text-[#7C2D12]">
            <p>
              Al guradar, los precios se actulizan en la carta. Tarjeta: +15%
              automatico.
            </p>
          </div>
          <div className="flex justify-between p-5">
            <button className="bg-[#C2410C] text-white p-3 w-40 rounded-lg">
              Guardar
            </button>

            <button className="border border-gray-300 p-2 w-28 rounded-lg text-gray-700 hover:bg-gray-100">
              Eliminar
            </button>
          </div>
        </section>
      </section>
    </div>
  );
}

export default DetalleProductos;
