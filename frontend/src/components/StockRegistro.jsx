
function StockRegistro() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-semibold text-gray-500">
            Insumos cargados
          </h2>
          <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
              <path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>
            </svg>
          </div>
        </div>

        <h3 className="text-3xl font-bold text-gray-800 mt-3">24</h3>
        <p className="text-sm text-gray-400 mt-1">Insumos registrados en stock</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm border border-orange-200 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-semibold text-gray-500">
            Bajo mínimo
          </h2>
          <div className="bg-orange-50 text-orange-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 9v4"/>
              <path d="M12 17h.01"/>
              <path d="M10.3 3.9 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3l-7.8-14.1a2 2 0 0 0-3.4 0Z"/>
            </svg>
          </div>
        </div>

        <h3 className="text-3xl font-bold text-orange-600 mt-3">2</h3>
        <p className="text-sm text-orange-500 mt-1">Necesitan reposición</p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm border border-red-200 hover:shadow-md transition">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-semibold text-gray-500">
            Agotados
          </h2>
          <div className="bg-red-50 text-red-600 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="m15 9-6 6"/>
              <path d="m9 9 6 6"/>
            </svg>
          </div>
        </div>

        <h3 className="text-3xl font-bold text-red-600 mt-3">1</h3>
        <p className="text-sm text-red-500 mt-1">Sin disponibilidad</p>
      </div>

    </div>
  );
}

export default StockRegistro;
