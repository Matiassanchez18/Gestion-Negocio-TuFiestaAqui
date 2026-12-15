function AnuncioCarta() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
      <p className="text-sm text-gray-600">
        Última actualización:{" "}
        <span className="font-semibold text-gray-800">hoy 10:42</span>
      </p>

      <p className="text-sm text-gray-500 mt-1">
        Los productos ocultos no aparecen acá.
      </p>
    </div>
  );
}

export default AnuncioCarta;