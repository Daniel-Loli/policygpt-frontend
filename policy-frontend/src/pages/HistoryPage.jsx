// policy-frontend/src/pages/HistoryPage.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchHistory } from "../services/api";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory().then((res) => setHistory(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h2 className="text-2xl font-semibold mb-6">Historial de análisis</h2>

        <div className="bg-white shadow p-5 rounded-lg">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-3">Nombre del archivo</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-3">{item.filename}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                      Completado
                    </span>
                  </td>
                  <td>
                    <button className="text-blue-600 underline">
                      Ver análisis
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
