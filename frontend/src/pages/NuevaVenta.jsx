import "../Style/NuevaVenta.css";
import ProductoNuevaVenta from "../components/ProductosNuevaVenta";

function NuevaVenta() {
  return (
    <div>
      <section>
        <h2 className="text-4xl text-heading">Nueva venta</h2>
        <p className="mt-2 text-sm font-normal leading-relaxed text-[#8f8174]">
          Elegí el producto, seleccioná la presentación (X18 o X30) y agregalo
          al ticket.
        </p>

        <div className="mt-5">
          <ul className="flex flex-wrap items-center  gap-3">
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
          <div className="ms-2 mt-10">
            <ProductoNuevaVenta></ProductoNuevaVenta>
          </div>
        </div>
        <div></div>
      </section>
    </div>
  );
}
export default NuevaVenta;
