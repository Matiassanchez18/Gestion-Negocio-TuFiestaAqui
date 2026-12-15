
function ManejoStock() {
  return (
    <section className="bg-white w-full max-w-md min-h-[500px] rounded-xl border border-gray-200 shadow-md overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <h2 className="font-bold text-xl text-gray-800">
          Ajuste Stock
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Detalle de la compra
        </p>
      </div>

      <div className="p-5">
        <form className="w-full">
          <div className="mb-5">
            <label
              htmlFor="insumo"
              className="block mb-2 text-sm font-semibold text-gray-700"
            >
              Insumo
            </label>

            <input
              type="text"
              id="insumo"
              className="bg-white border border-gray-300 text-gray-800 text-sm rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-[#C2410C] block w-full px-3 py-3 outline-none transition"
              placeholder="Ej: Pan de pancho"
              required
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="cantidad"
              className="block mb-2 text-sm font-semibold text-gray-700"
            >
              Cantidad
            </label>

            <input
              type="number"
              id="cantidad"
              min="1"
              className="bg-white border border-gray-300 text-gray-800 text-sm rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-[#C2410C] block w-full px-3 py-3 outline-none transition"
              placeholder="Ej: 60"
              required
            />
          </div>

          <div className="bg-[#FDE8DA] p-3 rounded-lg text-[#7C2D12] text-sm mb-5">
            <p>
              El stock se descuenta automáticamente al cobrar una venta.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold py-3 rounded-lg transition shadow-sm"
          >
            Guardar movimiento
          </button>
        </form>
      </div>
    </section>
  );
}

export default ManejoStock;
