// policy-frontend/src/pages/AnalyzePage.jsx
import Navbar from "../components/Navbar";

export default function AnalyzePage() {
  return (
    <>
      <Navbar />

      <div className="flex justify-center items-center mt-24">
        <div className="bg-white border rounded-xl shadow-md p-10 w-[500px]">
          <div className="flex justify-center mb-6">
            <div className="loader border-blue-600"></div>
          </div>

          <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">
            Analizando tu póliza...
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Extrayendo texto y ejecutando IA
          </p>

          <div className="space-y-3">
            <StatusItem number="1" text="Extracción PDF" />
            <StatusItem number="2" text="Interpretación con IA" />
            <StatusItem number="3" text="Generación del informe" />
          </div>
        </div>
      </div>
    </>
  );
}

function StatusItem({ number, text }) {
  return (
    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-md">
      <div className="w-6 h-6 bg-blue-600 text-white text-sm flex items-center justify-center rounded-full">
        {number}
      </div>
      <p className="text-gray-700">{text}</p>
    </div>
  );
}
