import "../Style/NuevaVenta.css"

function CardProducto() {
  return (
    <div>
      <section>
        <div className="bg-white w-full p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold mb-6">Barfy Gruesa 69grs</h3>

          <form>
            <fieldset>
              <div className="mt-4 flex flex-wrap gap-2">
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="memory-option"
                    value="X18"
                    className="peer sr-only"
                  />
                  <span className="block rounded-lg border border-gray-300 px-3 py-2 text-sm text-center hover:border-orange-500 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-600">
                    X18
                  </span>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="memory-option"
                    value="X30"
                    className="peer sr-only"
                  />
                  <span className="block rounded-lg border border-gray-300 px-3 py-2 text-sm text-center hover:border-orange-500 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-600">
                    X30
                  </span>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="memory-option"
                    value="X36"
                    className="peer sr-only"
                  />
                  <span className="block rounded-lg border border-gray-300 px-3 py-2 text-sm text-center hover:border-orange-500 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-600">
                    X36
                  </span>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="memory-option"
                    value="X60"
                    className="peer sr-only"
                  />
                  <span className="block rounded-lg border border-gray-300 px-3 py-2 text-sm text-center hover:border-orange-500 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-600">
                    X60
                  </span>
                </label>

                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="memory-option"
                    value="X72"
                    className="peer sr-only"
                  />
                  <span className="block rounded-lg border border-gray-300 px-3 py-2 text-sm text-center hover:border-orange-500 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-600">
                    X72
                  </span>
                </label>
              </div>
            </fieldset>
          </form>

          <div className="flex items-center justify-between mt-4">
            <h2 className="text-2xl text-[oklch(66.6%_0.179_58.318)] font-bold">
              $30.000
            </h2>

            <button className="Btn border text-[oklch(66.6%_0.179_58.318)] px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition">
              Agregar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CardProducto;
