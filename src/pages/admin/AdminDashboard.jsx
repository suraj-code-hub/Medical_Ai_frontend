import AdminSidebar from "../../components/AdminSidebar";

function AdminDashboard() {
  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-8 bg-slate-100 min-h-screen">

        <h1 className="text-4xl font-bold mb-8">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2>Total Doctors</h2>
            <p className="text-3xl font-bold">
              12
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2>Total Patients</h2>
            <p className="text-3xl font-bold">
              145
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2>Appointments</h2>
            <p className="text-3xl font-bold">
              78
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2>Today's Bookings</h2>
            <p className="text-3xl font-bold">
              8
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;