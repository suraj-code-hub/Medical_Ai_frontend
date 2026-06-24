import { useNavigate } from "react-router-dom";

function Appointment() {
  const navigate =
    useNavigate();

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    navigate(
      "/my-appointments"
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow w-full max-w-md"
      >

        <h1 className="text-3xl font-bold mb-6">
          Book Appointment
        </h1>

        <input
          type="date"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <select
          className="w-full border p-3 rounded-lg mb-4"
        >
          <option>
            10:00 AM
          </option>

          <option>
            11:00 AM
          </option>

          <option>
            04:00 PM
          </option>
        </select>

        <button
          className="w-full bg-green-600 text-white py-3 rounded-lg"
        >
          Confirm Appointment
        </button>

      </form>

    </div>
  );
}

export default Appointment;