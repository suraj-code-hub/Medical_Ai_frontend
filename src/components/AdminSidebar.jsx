import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h1 className="text-3xl font-bold mb-10">
        Admin Panel
      </h1>

      <div className="flex flex-col gap-5">

        <Link to="/admin/dashboard">
          Dashboard
        </Link>

        <Link to="/admin/doctors">
          Manage Doctors
        </Link>

        <Link to="/admin/add-doctor">
          Add Doctor
        </Link>

        <Link to="/admin/appointments">
          Appointments
        </Link>

      </div>

    </div>
  );
}

export default AdminSidebar;