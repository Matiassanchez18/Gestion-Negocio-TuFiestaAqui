import ContenidoCajas from "../components/ContenidoCaja";
import GastosDiarios from "../components/GastosDiarios";
import RegistroGasto from "../components/RegistroGasto";

function CajaGastos() {
  return (
    <div>
      <div className="p-3">
        <h2 className="text-4xl text-heading font-bold">Caja y gastos</h2>
        <p className="mt-2 text-sm font-normal leading-relaxed text-[#8f8174]">
          Apertura, cierre y gastos del día.
        </p>

        <div className="flex gap-20">
          <ContenidoCajas></ContenidoCajas>

          <div>
            <GastosDiarios></GastosDiarios>
            <RegistroGasto></RegistroGasto>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}
export default CajaGastos;
