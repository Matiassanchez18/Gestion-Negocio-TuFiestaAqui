
function ContenidoCajas() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
      <h2 className="font-bold text-xl text-gray-800 mb-5">
        Caja de hoy
      </h2>

      <div className="flex justify-between items-center py-4 border-b border-gray-200">
        <h2 className="text-gray-600">Apertura</h2>
        <h2 className="font-semibold text-gray-800">$20.000</h2>
      </div>

      <div className="flex justify-between items-center py-4 border-b border-gray-200">
        <h2 className="text-gray-600">Ventas en efectivo</h2>
        <h2 className="font-semibold text-green-600">$62.300</h2>
      </div>

      <div className="flex justify-between items-center py-4 border-b border-gray-200">
        <h2 className="text-gray-600">Ventas con tarjetas</h2>
        <h2 className="font-semibold text-gray-800">$14.000</h2>
      </div>

      <div className="flex justify-between items-center py-4 border-b border-gray-200">
        <h2 className="text-gray-600">Ventas por transferencia</h2>
        <h2 className="font-semibold text-gray-800">$8.000</h2>
      </div>

      <div className="flex justify-between items-center py-4 border-b border-gray-200">
        <h2 className="text-gray-600">Gastos del día</h2>
        <h2 className="font-semibold text-red-500">- $15.300</h2>
      </div>

      <div className="flex justify-between items-center bg-orange-50 rounded-lg p-4 mt-5">
        <h2 className="text-lg font-semibold text-gray-800">
          Efectivo esperado
        </h2>
        <h2 className="text-2xl font-bold text-[#C2410C]">
          $67.000
        </h2>
      </div>
    </div>
  );
}

export default ContenidoCajas;
