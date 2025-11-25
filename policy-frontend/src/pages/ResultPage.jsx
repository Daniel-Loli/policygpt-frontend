// policy-frontend/src/pages/ResultPage.jsx
import Navbar from "../components/Navbar";
import { useAnalysisStore } from "../store/analysisStore";

export default function ResultPage() {
  const { result } = useAnalysisStore();

  if (!result)
    return <p className="text-center mt-20 text-gray-500">No hay resultados</p>;

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10 p-6">
        {/* Header */}
        <div className="bg-white shadow p-5 rounded-lg mb-8">
          <h2 className="text-xl font-semibold mb-2">
            AutoSeguro_RIMAC_2025.pdf
          </h2>
          <p className="text-sm text-gray-400">
            Analizado hace 2 min — Modelo v2.3
          </p>
        </div>

        {/* Grid de tarjetas */}
        <div className="grid grid-cols-3 gap-6">

          <Card title="Coberturas" items={result.coverages} />
          <Card title="Exclusiones" items={result.exclusions} />
          <Card title="Deducibles" items={result.deductibles} />

        </div>

        {/* Resumen */}
        <div className="bg-white p-6 shadow rounded-lg mt-8">
          <h3 className="text-lg font-semibold mb-3">Resumen ejecutivo</h3>
          <p className="text-gray-700">{result.summary}</p>
        </div>
      </div>
    </>
  );
}

function Card({ title, items }) {
  return (
    <div className="bg-white p-6 shadow rounded-lg">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>

      {Array.isArray(items) ? (
        <ul className="space-y-2">
          {items.map((i, idx) => (
            <li key={idx} className="text-gray-700 flex items-center gap-2">
              ✔ {i}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-700">{items}</p>
      )}
    </div>
  );
}
