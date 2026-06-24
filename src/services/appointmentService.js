import api from "./api";

// BOOK APPOINTMENT
export const bookAppointment = async (data, token) => {
  const res = await api.post(
    "/appointments",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// MY APPOINTMENTS
export const getMyAppointments = async (token) => {
  const res = await api.get(
    "/appointments/my",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// GET ALL
export const getAppointments = async (token) => {
  const res = await api.get(
    "/appointments",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// UPDATE STATUS
export const updateAppointment = async (
  id,
  status,
  token
) => {
  const res = await api.put(
    `/appointments/${id}`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};