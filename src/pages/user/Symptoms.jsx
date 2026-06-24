

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Symptoms() {

//   const navigate =
//     useNavigate();

//   const [symptoms, setSymptoms] =
//     useState("");

//   const handleSubmit = (e) => {

//     e.preventDefault();

//     localStorage.setItem(
//       "symptoms",
//       symptoms
//     );

//     navigate("/loading-ai");
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-slate-100">

//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow w-full max-w-xl"
//       >

//         <h1 className="text-3xl font-bold mb-6">
//           Describe Your Symptoms
//         </h1>

//         <textarea
//           rows="6"
//           value={symptoms}
//           onChange={(e) =>
//             setSymptoms(
//               e.target.value
//             )
//           }
//           className="w-full border p-4 rounded"
//           placeholder="Example: Fever, headache, cough..."
//         />

//         <button
//           className="w-full bg-blue-600 text-white py-3 rounded mt-5"
//         >
//           Analyze Symptoms
//         </button>

//       </form>

//     </div>
//   );
// }

// export default Symptoms;

// !------------Change-----------
import { useState } from "react";
import { analyzeSymptoms } from "../../services/aiService";

function Symptoms() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    try {
      setLoading(true);

      const data = await analyzeSymptoms(symptoms);

      setResult(data.result);

    } catch (error) {
      console.log(error);
      alert("Error analyzing symptoms");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">
        AI Symptom Checker
      </h1>

      <textarea
        rows="6"
        className="w-full border p-3 rounded"
        placeholder="Enter symptoms..."
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />

      <button
        onClick={handleAnalyze}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        {loading ? "Analyzing..." : "Analyze Symptoms"}
      </button>

      {result && (
        <div className="mt-6 border p-4 rounded">
          <h2 className="font-bold mb-2">
            AI Analysis
          </h2>

          <pre className="whitespace-pre-wrap">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
}

export default Symptoms;
