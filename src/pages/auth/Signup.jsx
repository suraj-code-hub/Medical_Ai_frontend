// import { Link } from "react-router-dom";

// function Signup() {
//   return (
//     <div className="min-h-screen bg-slate-100 flex items-center justify-center">

//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

//         <h1 className="text-3xl font-bold text-center mb-6">
//           Signup
//         </h1>

//         <form className="space-y-4">

//           <input
//             type="text"
//             placeholder="Full Name"
//             className="w-full border p-3 rounded-lg"
//           />

//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full border p-3 rounded-lg"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full border p-3 rounded-lg"
//           />

//           <button
//             className="w-full bg-green-600 text-white py-3 rounded-lg"
//           >
//             Create Account
//           </button>

//         </form>

//         <p className="mt-4 text-center">
//           Already have an account?

//           <Link
//             to="/login"
//             className="text-blue-600 ml-2"
//           >
//             Login
//           </Link>
//         </p>

//       </div>

//     </div>
//   );
// }

// export default Signup;


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { registerUser } from "../../../src/services/authService"

function Signup() {
  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await registerUser(
          formData
        );

        alert(
          "Registration Successful"
        );

        navigate("/login");

      } catch (error) {
        console.log(error);
        alert(
          "Registration Failed"
        );
      }
    };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6">
          Signup
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={
              handleChange
            }
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg"
          >
            Create Account
          </button>

        </form>

        <p className="mt-4 text-center">
          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 ml-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Signup;