import Tabla from "../components/Tabla";
import DetalleProductos from "../components/DetalleProductos";

function Productos() {
  return (
    <div className="p-6">
      <section>
        <h2 className="text-4xl text-heading font-bold">Productos</h2>

        <p className="mt-2 text-sm text-[#8f8174]">
          Administrá y buscá los productos disponibles.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <form className="w-full md:w-64">
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m21 21-4.3-4.3m1.8-5.2a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>

              <input
                type="text"
                id="buscar-producto"
                placeholder="Buscar producto..."
                className="w-full ps-10 pe-4 py-3 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </form>

          <ul className="flex flex-wrap items-center gap-3">
            <li>
              <a href="#" className="categoria categoria-activa">
                Combos
              </a>
            </li>
            <li>
              <a href="#" className="categoria">
                Super Gruesas
              </a>
            </li>
            <li>
              <a href="#" className="categoria">
                Panchos
              </a>
            </li>
            <li>
              <a href="#" className="categoria">
                Aderezos
              </a>
            </li>
            <li>
              <a href="#" className="categoria">
                Snacks
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="bg-[#C2410C] text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Agregar producto
          </button>
        </div>

        <div className="mt-8"></div>
      </section>

      <section className="flex gap-40">
        <Tabla></Tabla>
        <DetalleProductos></DetalleProductos>
      </section>
    </div>
  );
}

export default Productos;
