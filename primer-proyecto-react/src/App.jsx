import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import Inicio from "./components/inicio/Inicio";
import Cuentas from "./components/cuentas/Cuentas";
import Transacciones from "./components/transacciones/Transacciones";
import Prestamos from "./components/prestamos/Prestamos";
import Reportes from "./components/reportes/Reportes";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/cuentas" element={<Cuentas />} />
        <Route path="/transacciones" element={<Transacciones />} />
        <Route path="/prestamos" element={<Prestamos />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
