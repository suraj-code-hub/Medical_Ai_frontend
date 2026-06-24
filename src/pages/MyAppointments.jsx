function MyAppointments() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        My Appointments
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-bold">
          Dr Raj Sharma
        </h2>

        <p>
          Date:
          15 June 2026
        </p>

        <p>
          Time:
          10:00 AM
        </p>

        <p className="text-green-600">
          Confirmed
        </p>

      </div>

    </div>
  );
}

export default MyAppointments;