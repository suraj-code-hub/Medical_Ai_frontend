import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h1 className="text-3xl font-bold mb-10">
        MediAI
      </h1>

      <div className="flex flex-col gap-5">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/symptoms">
          Symptoms
        </Link>

        <Link to="/doctors">
          Doctors
        </Link>

        <Link to="/appointments">
          Appointments
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;