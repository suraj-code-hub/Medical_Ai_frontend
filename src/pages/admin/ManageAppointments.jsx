import {
  useEffect,
  useState,
} from "react";

import AdminSidebar
from "../../components/AdminSidebar";

import {
  getAppointments,
  updateAppointment,
}
from "../../services/appointmentService";

function ManageAppointments() {

  const [
    appointments,
    setAppointments,
  ] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        const data =
          await getAppointments(
            user.token
          );

        setAppointments(
          data
        );

      } catch (error) {
        console.log(error);
      }

    };

  const handleStatus =
    async (
      id,
      status
    ) => {

      const user =
        JSON.parse(
          localStorage.getItem(
            "user"
          )
        );

      try {

        await updateAppointment(
          id,
          status,
          user.token
        );

        fetchAppointments();

      } catch (error) {
        console.log(error);
      }

    };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Manage Appointments
        </h1>

        {appointments.map(
          (item) => (

            <div
              key={item._id}
              className="bg-white p-5 rounded-xl shadow mb-4"
            >

              <h2>
                Patient:
                {
                  item
                    .patientId
                    ?.name
                }
              </h2>

              <h2>
                Doctor:
                {
                  item
                    .doctorId
                    ?.name
                }
              </h2>

              <p>
                Status:
                {
                  item.status
                }
              </p>

              <button
                onClick={() =>
                  handleStatus(
                    item._id,
                    "confirmed"
                  )
                }
                className="bg-green-500 text-white px-4 py-2 rounded mr-2"
              >
                Confirm
              </button>

              <button
                onClick={() =>
                  handleStatus(
                    item._id,
                    "cancelled"
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default ManageAppointments;