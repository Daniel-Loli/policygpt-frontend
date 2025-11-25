// policy-frontend/src/pages/UploadPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { analyzePDF } from "../services/api";
import { useAnalysisStore } from "../store/analysisStore";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { setResult } = useAnalysisStore();

  const handleAnalyze = async () => {
    if (!file) return alert("Sube un archivo PDF");

    navigate("/analyzing");

    try {
      const res = await analyzePDF(file);
      setResult(res.data);
      navigate("/result");
    } catch (err) {
      console.error(err);
      alert("Error analizando PDF");
      navigate("/");
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex flex-col items-center mt-20">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">
          Analiza tu póliza de seguro
        </h2>

        <div className="bg-gray-50 border border-gray-200 p-10 rounded-xl w-[600px] text-center">
          <div className="text-gray-500 mb-6">
            <div className="mx-auto w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-md mb-3">
              ↑
            </div>
            <p className="text-gray-500">Arrastra y suelta tu archivo aquí</p>
            <p className="text-gray-400 text-sm">
              O selecciónalo desde tu equipo
            </p>
          </div>

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="mb-6 ml-10"
          />

          <button
            onClick={handleAnalyze}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Analizar póliza
          </button>
        </div>

        <p className="text-gray-400 text-sm mt-3">
          Solo PDF, máximo 15 MB
        </p>
      </div>
    </>
  );
}
