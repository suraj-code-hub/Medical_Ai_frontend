// import { Link, useParams } from "react-router-dom";
// import doctors from "../data/doctors";

// function DoctorDetails() {
//   const { id } = useParams();

//   const doctor =
//     doctors.find(
//       (doc) =>
//         doc.id === Number(id)
//     );

//   return (
//     <div className="min-h-screen bg-slate-100 p-8">

//       <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8">

//         <img
//           src={doctor.image}
//           alt={doctor.name}
//           className="w-52 rounded-xl"
//         />

//         <h1 className="text-4xl font-bold mt-5">
//           {doctor.name}
//         </h1>

//         <p>
//           {doctor.specialization}
//         </p>

//         <p>
//           Experience:
//           {doctor.experience} Years
//         </p>

//         <p>
//           Fees:
//           ₹{doctor.fees}
//         </p>

//         <p>
//           Rating:
//           ⭐ {doctor.rating}
//         </p>

//         <Link
//           to="/appointment"
//           className="inline-block mt-6 bg-green-600 text-white px-8 py-3 rounded-xl"
//         >
//           Book Appointment
//         </Link>

//       </div>

//     </div>
//   );
// }

// export default DoctorDetails;

import { useParams, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { getDoctorById } from "../services/doctorService";

function DoctorDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {
    try {
      const data = await getDoctorById(id);

      setDoctor(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!doctor) return <h1>Loading...</h1>;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-4xl font-bold">{doctor.name}</h1>

        <p className="mt-3">{doctor.specialization}</p>

        <p className="mt-3">
          Experience:
          {doctor.experience}
          Years
        </p>

        <p className="mt-3">Fees: ₹{doctor.fees}</p>

        <button
          onClick={() => navigate(`/appointment?doctor=${doctor._id}`)}
          className="mt-6 bg-green-600 text-white px-5 py-3 rounded"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorDetails;
