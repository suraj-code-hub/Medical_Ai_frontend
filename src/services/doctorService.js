
import api from "./api";

export const getDoctors = async () => {
  const res = await api.get("/doctors");
  return res.data;
};

// //!-----change-----------
// export const getDoctors = async (
//   specialization
// ) => {
//   const res = await api.get(
//     "/doctors",
//     {
//       params: {
//         specialization,
//       },
//     }
//   );

//   return res.data;
// };

export const getDoctorById = async (id) => {
  const res = await api.get(`/doctors/${id}`);
  return res.data;
};

export const addDoctor = async (
  doctorData,
  token
) => {
  const res = await api.post(
    "/doctors",
    doctorData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

export const updateDoctor = async (
  id,
  doctorData,
  token
) => {
  const res = await api.put(
    `/doctors/${id}`,
    doctorData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

export const deleteDoctor = async (
  id,
  token
) => {
  const res = await api.delete(
    `/doctors/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};