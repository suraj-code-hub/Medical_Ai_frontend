// import { Routes, Route } from "react-router-dom";

// import Home from "../pages/Home";
// import Login from "../pages/Login";
// import Signup from "../pages/Signup";
// import Dashboard from "../pages/user/Dashboard";

// import Symptoms from "../pages/user/Symptoms";
// import LoadingAI from "../pages/LoadingAI";
// import AIResult from "../pages/user/AIResult";

// import Doctors from "../pages/Doctors";
// import DoctorDetails from "../pages/DoctorDetails";
// import Appointment from "../pages/Appointment";
// import MyAppointments from "../pages/MyAppointments";

// import AdminDashboard from "../pages/admin/AdminDashboard";
// import ManageDoctors from "../pages/admin/ManageDoctors";
// import AddDoctor from "../pages/admin/AddDoctor";
// import ManageAppointments from "../pages/admin/ManageAppointments";

// import AdminRoute from "./AdminRoute";

// import EditDoctor from "../pages/admin/EditDoctor";

// function AppRoutes() {
//   return (
// <Routes>
//       <Route path="/" element={<Home />} />

// <Route path="/login" element={<Login />} />
// <Route path="/signup" element={<Signup />} />

// {/* --------------Protected Routes---------------------------- */}
// <Route path="/dashboard" element={<Dashboard />} />
// <Route path="/symptoms" element={<Symptoms />} />
// <Route path="/doctors" element={<Doctors />} />
// <Route path="/doctor/:id" element={<DoctorDetails />} />
// <Route path="/appointment" element={<Appointment />} />
// <Route path="/my-appointments" element={<MyAppointments />} />
// <Route path="/loading-ai" element={<LoadingAI />} />
// <Route path="/ai-result" element={<AIResult />} />

// {/* -----------Admin Routes------------------------------------- */}
// {/* <Route path="/dashboard" element={<Dashboard />} /> */}
// <Route path="/admin/dashboard"element={<AdminRoute><AdminDashboard /></AdminRoute>}/>

// <Route
//         path="/admin/doctors"
//         element={
//           <AdminRoute>
//             <ManageDoctors />
//           </AdminRoute>
//         }
//       />
// {/* <Route
//         path="/admin/add-doctor"
//         element={
//           <AdminRoute>
//             <AddDoctor />
//           </AdminRoute>
//         }
//       /> */}

// <Route path="/admin/add-doctor" element={<AddDoctor />} />

// <Route
//         path="/admin/appointments"
//         element={
//           <AdminRoute>
//             <ManageAppointments />
//           </AdminRoute>
//         }
//       />

// <Route
//   path="/admin/edit-doctor/:id"
//   element={
//     <AdminRoute>
//       <EditDoctor />
//     </AdminRoute>
//   }
// />
//     </Routes>
//   );
// }

// export default AppRoutes;

import { Routes, Route } from "react-router-dom";

// pages (common + auth)
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// user
import Dashboard from "../pages/user/Dashboard";
import Symptoms from "../pages/user/Symptoms";
import Doctors from "../pages/Doctors";
import DoctorDetails from "../pages/DoctorDetails";
import Appointment from "../pages/Appointment";
import MyAppointments from "../pages/MyAppointments";
import AIResult from "../pages/user/AIResult";
import LoadingAI from "../pages/LoadingAI";

// admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageDoctors from "../pages/admin/ManageDoctors";
import AddDoctor from "../pages/admin/AddDoctor";
import ManageAppointments from "../pages/admin/ManageAppointments";
import EditDoctor from "../pages/admin/EditDoctor";

// routes protection
import AdminRoute from "./AdminRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* ---------------- PUBLIC ROUTES ---------------- */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* ---------------- USER ROUTES ---------------- */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/symptoms" element={<Symptoms />} />
      <Route path="/symptom-checker" element={<Symptoms />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/doctor/:id" element={<DoctorDetails />} />
      <Route path="/appointment" element={<Appointment />} />
      <Route path="/my-appointments" element={<MyAppointments />} />
      <Route path="/loading-ai" element={<LoadingAI />} />
      <Route path="/ai-result" element={<AIResult />} />

      {/* ---------------- ADMIN ROUTES ---------------- */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/doctors"
        element={
          <AdminRoute>
            <ManageDoctors />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/add-doctor"
        element={
          <AdminRoute>
            <AddDoctor />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/appointments"
        element={
          <AdminRoute>
            <ManageAppointments />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/edit-doctor/:id"
        element={
          <AdminRoute>
            <EditDoctor />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
