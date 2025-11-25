// policy-frontend/src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b shadow-sm px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 bg-blue-600 rounded-sm"></div>
        <h1 className="font-semibold text-gray-700">PolicyGPT Enterprise</h1>
      </div>

      <div className="flex gap-6 text-sm text-gray-600">
        <Link to="/">Panel</Link>
        <Link to="/history">Historial</Link>
        <Link to="/config">Configuración</Link>
      </div>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
        Cuenta
      </button>
    </nav>
  );
}
