function RegistroGasto() {
  return (
    <div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
        <h2 className="font-bold text-xl text-gray-800 mb-1">
          Registrar gasto
        </h2>

        <p className="text-sm text-gray-400 mb-5">
          Cargá un nuevo gasto del día
        </p>

        <form>
          {/* Concepto */}
          <div className="mb-5">
            <label
              htmlFor="concepto"
              className="block mb-2 text-sm font-semibold text-gray-700"
            >
              Concepto
            </label>

            <input
              type="text"
              id="concepto"
              placeholder="Ej: Compra de pan"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100 transition"
              required
            />
          </div>

          {/* Monto */}
          <div className="mb-5">
            <label
              htmlFor="monto"
              className="block mb-2 text-sm font-semibold text-gray-700"
            >
              Monto
            </label>

            <input
              type="number"
              id="monto"
              min="1"
              placeholder="Ej: 9800"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100 transition"
              required
            />
          </div>

          {/* Tipo */}
          <div className="mb-5">
            <label
              htmlFor="tipo"
              className="block mb-2 text-sm font-semibold text-gray-700"
            >
              Tipo de gasto
            </label>

            <select
              id="tipo"
              className="w-full px-3 py-3 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-orange-100 transition"
              required
            >
              <option value="">Seleccionar tipo</option>
              <option value="insumo">Insumos</option>
              <option value="servicios">Servicios</option>
              <option value="mantenimiento">Mantenimiento</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold py-3 rounded-lg transition shadow-sm"
          >
            Guardar gasto
          </button>
        </form>
      </div>
    </div>
  );
}
export default RegistroGasto;
