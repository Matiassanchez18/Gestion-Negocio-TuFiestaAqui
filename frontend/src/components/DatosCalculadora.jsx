function DatosCalculadora(){
    return(
      <section className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm w-full">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="font-bold text-xl text-gray-800">
            Presupuesto de fiesta
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Calculá el costo estimado del pedido
          </p>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-[#FFF8EF] px-4 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800">
            Productos del presupuesto
          </h3>
        </div>

        <div className="divide-y divide-gray-100">
          <div className="flex justify-between items-center px-4 py-4 gap-3">
            <div>
              <p className="font-medium text-gray-800">
                1 x Barfy Gruesas X30
              </p>
            </div>
            <p className="font-semibold text-gray-800 whitespace-nowrap">
              $30.000
            </p>
          </div>

          <div className="flex justify-between items-center px-4 py-4 gap-3">
            <p className="font-medium text-gray-800">
              1 x Paty Gruesas X18
            </p>
            <p className="font-semibold text-gray-800 whitespace-nowrap">
              $26.000
            </p>
          </div>

          <div className="flex justify-between items-center px-4 py-4 gap-3">
            <p className="font-medium text-gray-800">
              2 x ICB X12
            </p>
            <p className="font-semibold text-gray-800 whitespace-nowrap">
              $10.000
            </p>
          </div>

          <div className="flex justify-between items-center px-4 py-4 gap-3">
            <p className="font-medium text-gray-800">
              1 x Paladini X18
            </p>
            <p className="font-semibold text-gray-800 whitespace-nowrap">
              $13.600
            </p>
          </div>
        </div>
      </div>

      <div className="bg-orange-50 rounded-xl p-5 mt-5">
        <p className="text-sm font-medium text-gray-600">
          Total estimado
        </p>

        <h3 className="text-3xl font-bold text-[#C2410C] mt-1">
          $79.600
        </h3>
      </div>

      <button
        type="button"
        className="w-full mt-5 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold py-3 rounded-lg transition shadow-sm"
      >
        Pasar a nueva venta
      </button>
    </section>
    )
}
export default DatosCalculadora