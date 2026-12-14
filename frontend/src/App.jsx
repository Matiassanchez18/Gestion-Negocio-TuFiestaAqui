import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import NuevaVenta from "./pages/NuevaVenta"
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/NuevaVenta" element={<NuevaVenta />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;