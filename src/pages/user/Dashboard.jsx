// import Sidebar from "../components/Sidebar";

// function Dashboard() {
//   return (
//     <div className="flex">

//       <Sidebar />

//       <div className="flex-1 p-8 bg-slate-100 min-h-screen">

//         <h1 className="text-4xl font-bold">
//           Patient Dashboard
//         </h1>

//         <div className="grid md:grid-cols-3 gap-6 mt-8">

//           <div className="bg-white p-6 rounded-xl shadow">
//             Find Doctors
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow">
//             My Appointments
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow">
//             AI Reports
//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Dashboard;

import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold mb-2">
          Welcome,
          {user?.user?.name}
        </h1>

        <p className="text-gray-600 mb-10">
          Find the best doctor using AI
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold">
              AI Symptom Analysis
            </h2>

            <p className="mt-2 text-gray-500">
              Enter symptoms and get doctor recommendations.
            </p>

            <button
              onClick={() =>
                navigate("/symptoms")
              }
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Start Analysis
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold">
              Doctors
            </h2>

            <p className="mt-2 text-gray-500">
              Browse all specialists.
            </p>

            <button
              onClick={() =>
                navigate("/doctors")
              }
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              View Doctors
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold">
              My Appointments
            </h2>

            <p className="mt-2 text-gray-500">
              Check your bookings.
            </p>

            <button
              onClick={() =>
                navigate("/my-appointments")
              }
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded"
            >
              Open
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;