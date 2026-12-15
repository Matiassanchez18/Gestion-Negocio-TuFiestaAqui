
function TablaStock() {
  return (
    <div className="bg-white w-300 rounded-xl border border-gray-200 shadow-sm mt-6 overflow-hidden">

      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800">
          Registro de stock
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Control y disponibilidad de insumos
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#FFF8EF] text-gray-700">
            <tr>
              <th className="px-6 py-4 font-semibold">Insumo</th>
              <th className="px-6 py-4 font-semibold">Categoría</th>
              <th className="px-6 py-4 font-semibold">Stock actual</th>
              <th className="px-6 py-4 font-semibold">Stock mínimo</th>
              <th className="px-6 py-4 font-semibold">Estado</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            <tr className="hover:bg-orange-50/40 transition">
              <td className="px-6 py-4 font-medium text-gray-800">Pan de hamburguesa</td>
              <td className="px-6 py-4 text-gray-600">Panificados</td>
              <td className="px-6 py-4 text-gray-700">120</td>
              <td className="px-6 py-4 text-gray-700">30</td>
              <td className="px-6 py-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Disponible
                </span>
              </td>
            </tr>

            <tr className="hover:bg-orange-50/40 transition">
              <td className="px-6 py-4 font-medium text-gray-800">Salchichas</td>
              <td className="px-6 py-4 text-gray-600">Carnes</td>
              <td className="px-6 py-4 text-gray-700">8</td>
              <td className="px-6 py-4 text-gray-700">20</td>
              <td className="px-6 py-4">
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Bajo mínimo
                </span>
              </td>
            </tr>

            <tr className="hover:bg-orange-50/40 transition">
              <td className="px-6 py-4 font-medium text-gray-800">Medallones</td>
              <td className="px-6 py-4 text-gray-600">Carnes</td>
              <td className="px-6 py-4 text-gray-700">0</td>
              <td className="px-6 py-4 text-gray-700">15</td>
              <td className="px-6 py-4">
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Agotado
                </span>
              </td>
            </tr>

            <tr className="hover:bg-orange-50/40 transition">
              <td className="px-6 py-4 font-medium text-gray-800">Aderezos</td>
              <td className="px-6 py-4 text-gray-600">Condimentos</td>
              <td className="px-6 py-4 text-gray-700">45</td>
              <td className="px-6 py-4 text-gray-700">10</td>
              <td className="px-6 py-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Disponible
                </span>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaStock;
