// import AdminSidebar from "../../components/AdminSidebar";

// import { useEffect, useState } from "react";

// import AdminSidebar from "../../components/AdminSidebar";

// import {
//   getDoctors,
//   deleteDoctor,
// } from "../../services/doctorService";

// function ManageDoctors() {

//   const [doctors, setDoctors] =
//   useState([]);

//   useEffect(() => {
//   fetchDoctors();
// }, []);

// const fetchDoctors = async () => {
//   try {
//     const data =
//       await getDoctors();

//     setDoctors(data);
//   } catch (error) {
//     console.log(error);
//   }
// };

// const handleDelete =
//   async (id) => {

//     const user =
//       JSON.parse(
//         localStorage.getItem(
//           "user"
//         )
//       );

//     try {

//       await deleteDoctor(
//         id,
//         user.token
//       );

//       fetchDoctors();

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="flex">

//       <AdminSidebar />

//       <div className="flex-1 p-8">

//         <h1 className="text-4xl font-bold mb-8">
//           Manage Doctors
//         </h1>

//         <table className="w-full bg-white shadow rounded-xl">

//           <thead>
//             <tr className="border-b">

//               <th className="p-4">
//                 Name
//               </th>

//               <th>
//                 Specialization
//               </th>

//               <th>
//                 Actions
//               </th>

//             </tr>
//           </thead>

//           <tbody>

//             {doctors.map((doctor) => (

//               <tr
//                 key={doctor._id}
//                 className="border-b"
//               >

//                 <td className="p-4">
//                   {doctor.name}
//                 </td>

//                 <td>
//                   {doctor.specialization}
//                 </td>

//                 <td>

//                   <button
//                     className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
//                   >
//                     Edit
//                   </button>

//                   <button
//   onClick={() =>
//     handleDelete(
//       doctor._id
//     )
//   }
//   className="bg-red-500 text-white px-4 py-2 rounded"
// >
//   Delete
// </button>

//                 </td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

// export default ManageDoctors;

import { useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar";

import { Link } from "react-router-dom";

import { getDoctors, deleteDoctor } from "../../services/doctorService";

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const data = await getDoctors();

      setDoctors(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await deleteDoctor(id, user.token);

      fetchDoctors();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">Manage Doctors</h1>

        <table className="w-full bg-white shadow rounded-xl">
          <thead>
            <tr className="border-b">
              <th className="p-4">Name</th>

              <th>Specialization</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor._id} className="border-b">
                <td className="p-4">{doctor.name}</td>

                <td>{doctor.specialization}</td>

                <td>
                  <Link to={`/admin/edit-doctor/${doctor._id}`}>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(doctor._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageDoctors;
