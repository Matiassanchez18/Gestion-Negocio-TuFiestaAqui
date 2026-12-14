
function Ticket() {
  return (
    <section className="bg-white w-full min-h-[500px] rounded-xl border border-gray-200 shadow-md overflow-hidden">

      {/* Encabezado */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-xl text-gray-800">
            Ticket actual
          </h2>

          <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
            Nueva venta
          </span>
        </div>

        <p className="text-sm text-gray-400 mt-1">
          Detalle de la compra
        </p>
      </div>

      {/* Productos */}
      <div className="p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-700">
            Productos agregados
          </h3>

          <span className="text-sm text-gray-400">
            0 productos
          </span>
        </div>

        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="bg-orange-50 rounded-full p-4 mb-3">
            <span className="text-3xl">🛒</span>
          </div>

          <p className="font-medium text-gray-600">
            Tu ticket está vacío
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Agregá productos para comenzar la venta.
          </p>
        </div>
      </div>

      {/* Totales */}
      <div className="border-t border-gray-100 p-5">
        <div className="flex justify-between text-sm text-gray-500 mb-3">
          <span>Subtotal</span>
          <span>$0</span>
        </div>

        <div className="flex justify-between items-center mb-5">
          <span className="font-bold text-lg text-gray-800">
            Total
          </span>

          <span className="font-bold text-2xl text-[oklch(66.6%_0.179_58.318)]">
            $0
          </span>
        </div>

        <button
          disabled
          className="w-full bg-[oklch(66.6%_0.179_58.318)] text-white font-semibold py-3 rounded-lg opacity-50 cursor-not-allowed"
        >
          Cobrar y registrar
        </button>
      </div>

    </section>
  );
}

export default Ticket;
