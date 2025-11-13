import { Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import Register from "./components/login/Register";
import Inicio from "./components/inicio/Inicio";
import Cuentas from "./components/cuentas/Cuentas";
import Transacciones from "./components/transacciones/Transacciones";
import Prestamos from "./components/prestamos/Prestamos";
import Reportes from "./components/reportes/Reportes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/inicio" element={<Inicio />} />
      <Route path="/cuentas" element={<Cuentas />} />
      <Route path="/transacciones" element={<Transacciones />} />
      <Route path="/prestamos" element={<Prestamos />} />
      <Route path="/reportes" element={<Reportes />} />
    </Routes>
  );
}

export default App;

