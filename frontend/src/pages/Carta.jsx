import CartaContenido from "../components/CartaContenido";
import AnuncioCarta from "../components/AnuncioCarta";

function Carta() {
  return (
    <section className="p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl text-heading font-bold">Carta</h2>
        <AnuncioCarta />
      </div>

      <div className="mt-6">
        <CartaContenido />
      </div>
    </section>
  );
}

export default Carta;