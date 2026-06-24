import { useEffect } from "react";
import { useState } from "react";

import { getDoctors }
from "../services/doctorService";

import DoctorCard
from "../components/DoctorCard";

function Doctors() {

  const [
    doctors,
    setDoctors,
  ] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors =
    async () => {

      try {

        const data =
          await getDoctors();

        setDoctors(data);

      } catch (error) {

        console.log(error);

      }

    };

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Available Doctors
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {doctors.map(
          (doctor) => (

            <DoctorCard
              key={
                doctor._id
              }
              doctor={
                doctor
              }
            />

          )
        )}

      </div>

    </div>
  );
}

export default Doctors;
