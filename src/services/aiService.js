// import api from "./api";

// export const analyzeSymptoms = async (symptoms) => {
//   const res = await api.post("/ai/analyze", {
//     symptoms,
//   });

//   return res.data;
// };

// !--------Change----------
import axios from "axios";

export const analyzeSymptoms = async (symptoms) => {
  const response = await axios.post(
    "http://localhost:5000/api/ai/analyze",
    { symptoms }
  );

  return response.data;
};