import "../Style/NuevaVenta.css";
import ProductoNuevaVenta from "../components/ProductosNuevaVenta";
import Ticket from "../components/Ticket";

function NuevaVenta() {
  return (
    <div className="w-full min-h-screen bg-[#FFF8EF] p-6">
      <section>
        <h2 className="text-4xl text-heading font-bold">Nueva venta</h2>

        <p className="mt-2 text-sm font-normal leading-relaxed text-[#8f8174]">
          Elegí el producto, seleccioná la presentación (X18 o X30) y agregalo
          al ticket.
        </p>

        <div className="mt-10">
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,850px)_280px] gap-x-40 mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 content-start">
            <ProductoNuevaVenta />
            <ProductoNuevaVenta />
            <ProductoNuevaVenta />
            <ProductoNuevaVenta />
          </div>

          <div className="w-[400px]">
            <Ticket />
          </div>
        </div>
      </section>
    </div>
  );
}

export default NuevaVenta;
