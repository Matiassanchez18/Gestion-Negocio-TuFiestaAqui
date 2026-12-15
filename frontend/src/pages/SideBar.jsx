
import { NavLink } from "react-router-dom";

const opciones = [
  { nombre: "Dashboard", ruta: "/", icono: "dashboard" },
  { nombre: "Nueva venta", ruta: "/NuevaVenta", icono: "venta" },
  { nombre: "Productos", ruta: "/Productos", icono: "productos" },
  { nombre: "Carta", ruta: "/carta", icono: "carta" },
  { nombre: "Estadísticas", ruta: "/estadisticas", icono: "estadisticas" },
  { nombre: "Stock", ruta: "/Stock", icono: "stock" },
  { nombre: "Caja y gastos", ruta: "/caja", icono: "caja" },
  { nombre: "Calculadora", ruta: "/calculadora", icono: "calculadora" },
  { nombre: "Usuarios", ruta: "/usuarios", icono: "usuarios" },
];

function Icono({ tipo }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (tipo) {
    case "dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );

    case "venta":
      return (
        <svg {...props}>
          <path d="M4 5h16l-1.5 14h-13L4 5Z" />
          <path d="M9 9a3 3 0 0 0 6 0" />
          <path d="M8 5a4 4 0 0 1 8 0" />
        </svg>
      );

    case "productos":
      return (
        <svg {...props}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>
      );

    case "carta":
      return (
        <svg {...props}>
          <path d="M6 3h12a2 2 0 0 1 2 2v16H4V5a2 2 0 0 1 2-2Z" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );

    case "estadisticas":
      return (
        <svg {...props}>
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      );

    case "stock":
      return (
        <svg {...props}>
          <path d="M3 7h18v14H3z" />
          <path d="M3 7 6 3h12l3 4M12 7v14" />
        </svg>
      );

    case "caja":
      return (
        <svg {...props}>
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <path d="M3 10h18M7 15h3M16 15h1" />
          <path d="M7 6V4h10v2" />
        </svg>
      );

    case "calculadora":
      return (
        <svg {...props}>
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2" />
        </svg>
      );

    case "usuarios":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20a6 6 0 0 1 12 0" />
          <path d="M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5" />
        </svg>
      );

    default:
      return null;
  }
}

function SideBar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[230px] flex-col border-r border-[#eee7dc] bg-[#fffdf9] px-4 py-6">

      <div className="mb-8 border-b border-[#f0e9df] px-2 pb-5">
        <h1 className="text-[19px] font-extrabold tracking-tight text-[#a94318]">
          Tu Fiesta Aquí
        </h1>
        <p className="mt-1 text-[10px] tracking-wide text-[#9b8b7d]">
          Gestión del negocio
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {opciones.map((opcion) => (
          <NavLink
            key={opcion.nombre}
            to={opcion.ruta}
            end={opcion.ruta === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-all duration-200 ${
                isActive
                  ? "bg-[#f8e9dc] font-semibold text-[#b94b1c]"
                  : "text-[#75695e] hover:bg-[#f8f2eb] hover:text-[#a94318]"
              }`
            }
          >
            <Icono tipo={opcion.icono} />
            <span>{opcion.nombre}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[#f0e9df] px-2 pt-4">
        <p className="text-[10px] text-[#aa9b8d]">
          Panel de administración
        </p>
      </div>
    </aside>
  );
}

export default SideBar;
