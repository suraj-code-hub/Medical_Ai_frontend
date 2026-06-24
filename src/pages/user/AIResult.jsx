

import { useNavigate } from "react-router-dom";

function AIResult() {

  const navigate =
    useNavigate();

  const symptoms =
    localStorage.getItem(
      "symptoms"
    );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-4xl font-bold mb-4">
          AI Analysis Result
        </h1>

        <p className="mb-5">
          Symptoms:
          {symptoms}
        </p>

        <div className="bg-green-100 p-5 rounded">

          <h2 className="text-2xl font-bold">
            Suggested Specialist
          </h2>

          <p>
            General Physician
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/doctors")
          }
          className="mt-6 bg-blue-600 text-white px-5 py-3 rounded"
        >
          View Doctors
        </button>

      </div>

    </div>
  );
}

export default AIResult;