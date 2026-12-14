import CartaContenido from "../components/CartaContenido";

function Carta() {
  return (
    <section className="p-6">
      <h2 className="text-4xl text-heading font-bold">Carta</h2>
      <div className="bg-white w-full h-full mt-10">
        <CartaContenido></CartaContenido>
      </div>
    </section>
  );
}
export default Carta;
