// import { Link } from "react-router-dom";

// function DoctorCard({ doctor }) {
//   return (
//     <div className="bg-white rounded-2xl shadow overflow-hidden">

//       <img
//         src={doctor.image}
//         alt={doctor.name}
//         className="h-56 w-full object-cover"
//       />

//       <div className="p-5">

//         <h2 className="text-xl font-bold">
//           {doctor.name}
//         </h2>

//         <p className="text-blue-600">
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
//           ⭐ {doctor.rating}
//         </p>

//         <Link
//           to={`/doctor/${doctor.id}`}
//           className="block mt-4 bg-blue-600 text-white text-center py-3 rounded-xl"
//         >
//           View Details
//         </Link>

//       </div>

//     </div>
//   );
// }

// export default DoctorCard;

import { Link }
from "react-router-dom";

function DoctorCard({
  doctor,
}) {

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold">
        {doctor.name}
      </h2>

      <p className="text-gray-500 mt-2">
        {
          doctor.specialization
        }
      </p>

      <p className="mt-2">
        Experience:
        {
          doctor.experience
        }
        Years
      </p>

      <Link
        to={`/doctor/${doctor._id}`}
      >

        <button
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Details
        </button>

      </Link>

    </div>

  );
}

export default DoctorCard;