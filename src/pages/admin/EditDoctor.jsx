import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import AdminSidebar from "../../components/AdminSidebar";

import {
  getDoctorById,
  updateDoctor,
} from "../../services/doctorService";

function EditDoctor() {
  const { id } = useParams();

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      specialization: "",
      experience: "",
      fees: "",
      city: "",
      image: "",
    });

  useEffect(() => {
    loadDoctor();
  }, []);

  const loadDoctor =
    async () => {
      try {
        const data =
          await getDoctorById(
            id
          );

        setFormData(data);
      } catch (error) {
        console.log(error);
      }
    };

  const handleChange =
    (e) => {
      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      const user =
        JSON.parse(
          localStorage.getItem(
            "user"
          )
        );

      try {
        await updateDoctor(
          id,
          formData,
          user.token
        );

        alert(
          "Doctor Updated Successfully"
        );

        navigate(
          "/admin/doctors"
        );

      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="flex">

      <AdminSidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Doctor
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          className="bg-white p-6 rounded-xl shadow max-w-xl"
        >

          <input
            type="text"
            name="name"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
            placeholder="Doctor Name"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="specialization"
            value={
              formData.specialization
            }
            onChange={
              handleChange
            }
            placeholder="Specialization"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="number"
            name="experience"
            value={
              formData.experience
            }
            onChange={
              handleChange
            }
            placeholder="Experience"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="number"
            name="fees"
            value={
              formData.fees
            }
            onChange={
              handleChange
            }
            placeholder="Fees"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="city"
            value={
              formData.city
            }
            onChange={
              handleChange
            }
            placeholder="City"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            name="image"
            value={
              formData.image
            }
            onChange={
              handleChange
            }
            placeholder="Image URL"
            className="w-full border p-3 rounded mb-4"
          />

          <button
            className="bg-green-600 text-white px-8 py-3 rounded"
          >
            Update Doctor
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditDoctor;