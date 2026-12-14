
function Tabla() {
  return (
    <div className="relative overflow-x-auto bg-white shadow-sm rounded-xl border border-gray-200 p-3 mt-6">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="bg-[#FFF8EF] text-gray-700 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 font-semibold">Producto</th>
            <th className="px-6 py-4 font-semibold">Color</th>
            <th className="px-6 py-4 font-semibold">Categoría</th>
            <th className="px-6 py-4 font-semibold">Precio</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {[
            { nombre: 'Apple MacBook Pro 17"', color: "Silver", categoria: "Laptop", precio: "$2999" },
            { nombre: "Microsoft Surface Pro", color: "White", categoria: "Laptop PC", precio: "$1999" },
            { nombre: "Magic Mouse 2", color: "Black", categoria: "Accessories", precio: "$99" },
            { nombre: "Google Pixel Phone", color: "Gray", categoria: "Phone", precio: "$799" },
            { nombre: "Apple Watch 5", color: "Red", categoria: "Wearables", precio: "$999" },
          ].map((producto, index) => (
            <tr
              key={index}
              className="hover:bg-orange-50/40 transition-colors"
            >
              <th className="px-6 py-4 font-semibold text-gray-800 whitespace-nowrap">
                {producto.nombre}
              </th>
              <td className="px-6 py-4">{producto.color}</td>
              <td className="px-6 py-4">{producto.categoria}</td>
              <td className="px-6 py-4 font-semibold text-gray-800">
                {producto.precio}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tabla;
