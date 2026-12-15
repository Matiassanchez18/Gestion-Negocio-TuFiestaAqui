import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import NuevaVenta from "./pages/NuevaVenta"
import Productos from "./pages/Productos";
import Carta from "./pages/Carta";
import Stock from "./pages/Stock";
import CajaGastos from "./pages/CajaGatos";
import Calculadora from "./pages/Calculadors";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/NuevaVenta" element={<NuevaVenta />} />
          <Route path="/Productos" element={<Productos/>}></Route>
          <Route path="/Carta" element={<Carta/>}></Route>
          <Route path="/Stock" element={<Stock/>}></Route>
          <Route path="/Caja" element={<CajaGastos/>}></Route>
          <Route path="/Calculadora" element={<Calculadora/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;