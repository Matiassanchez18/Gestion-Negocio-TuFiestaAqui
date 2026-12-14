
function Tabla() {
  return (
    <div className="relative overflow-x-auto bg-white shadow-sm rounded-xl border border-gray-200 p-3 mt-6 w-200">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="bg-[#FFF8EF] text-gray-700 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 font-semibold">Producto</th>
            <th className="px-6 py-4 font-semibold">Linea</th>
            <th className="px-6 py-4 font-semibold">Categoría</th>
            <th className="px-6 py-4 font-semibold">Precio</th>
            <th className="px-6 py-4 font-semibold">Presentacion</th>
            <th className="px-6 py-4 font-semibold">Estado</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {[
            { nombre: 'Barfy Gruesas 69grs"', linea: "Barfy", categoria: "Hamburgesa", precio: "$20.0000", Presentaciones:"X18-X72", Estado:"Activo"},
          ].map((producto, index) => (
            <tr
              key={index}
              className="hover:bg-orange-50/40 transition-colors"
            >
              <th className="px-6 py-4 font-semibold text-gray-800 whitespace-nowrap">
                {producto.nombre}
              </th>
              <td className="px-6 py-4">{producto.linea}</td>
              <td className="px-6 py-4">{producto.categoria}</td>
              <td className="px-6 py-4 font-semibold text-gray-800">
                {producto.precio}
              </td>
              <td className="px-6 py-4 font-semibold text-gray-800">
                {producto.Presentaciones}
              </td>
              <td className="px-6 py-4 font-semibold text-gray-800">
                {producto.Estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tabla;
