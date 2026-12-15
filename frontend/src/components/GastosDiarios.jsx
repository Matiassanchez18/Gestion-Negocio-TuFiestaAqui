
function GastosDiarios() {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200">
      <h2 className="font-bold text-xl text-gray-800 mb-5">
        Gastos del día
      </h2>

      <div className="relative overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="text-gray-700 bg-[#FFF8EF] border-b border-gray-200">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">
                Concepto
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Categoría
              </th>
              <th scope="col" className="px-6 py-3 font-semibold">
                Monto
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            <tr className="hover:bg-orange-50/40 transition">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap"
              >
                Compra pan
              </th>
              <td className="px-6 py-4 text-gray-600">
                Insumo
              </td>
              <td className="px-6 py-4 font-semibold text-red-500">
                $9.800
              </td>
            </tr>

            <tr className="hover:bg-orange-50/40 transition">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap"
              >
                Gas
              </th>
              <td className="px-6 py-4 text-gray-600">
                Servicios
              </td>
              <td className="px-6 py-4 font-semibold text-red-500">
                $5.500
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GastosDiarios;
