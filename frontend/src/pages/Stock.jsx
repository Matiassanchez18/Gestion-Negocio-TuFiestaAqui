import ManejoStock from "../components/ManejoStock";
import StockRegistro from "../components/StockRegistro";
import TablaStock from "../components/TablaStock";

function Stock() {
  return (
    <div className="p-6">
      <div>
        <h2 className="text-4xl text-heading font-bold">Control de stock</h2>

        <p className="text-sm text-[#6B5E55] mt-1">
          insumos, minimos y alertas
        </p>

        <StockRegistro></StockRegistro>
        <div className="flex gap-30 mt-15">
          <TablaStock></TablaStock>
          <ManejoStock></ManejoStock>
        </div>
      </div>
    </div>
  );
}
export default Stock;
