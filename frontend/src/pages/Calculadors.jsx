import CalculadoraVista from "../components/CalculadoraVista";
import DatosCalculadora from "../components/DatosCalculadora";

function Calculadora() {
  return (
    <div>
        <div className="flex gap-10">

      <CalculadoraVista />
      <DatosCalculadora></DatosCalculadora>
        </div>
    </div>
  );
}
export default Calculadora;
