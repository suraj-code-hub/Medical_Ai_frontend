// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate =
//     useNavigate();

//   const [email, setEmail] =
//     useState("");

//   const [
//     password,
//     setPassword,
//   ] = useState("");

//   const handleSubmit =
//     async (e) => {
//       e.preventDefault();

//       console.log({
//         email,
//         password,
//       });

//       navigate("/dashboard");
//     };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">

//       <form
//         onSubmit={
//           handleSubmit
//         }
//         className="bg-white p-8 rounded-lg shadow-lg w-96"
//       >

//         <h2 className="text-3xl font-bold mb-6 text-center">
//           Login
//         </h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) =>
//             setEmail(
//               e.target.value
//             )
//           }
//           className="w-full border p-3 rounded mb-4"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) =>
//             setPassword(
//               e.target.value
//             )
//           }
//           className="w-full border p-3 rounded mb-4"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-3 rounded"
//         >
//           Login
//         </button>

//       </form>

//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";

// import { loginUser } from "../services/authService";
import { loginUser } from "../../../src/services/authService";

function Login() {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const data =
          await loginUser({
            email,
            password,
          });

        localStorage.setItem(
          "user",
          JSON.stringify(data)
        );

        alert(
          "Login Successful"
        );

        navigate(
          "/dashboard"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Login Failed"
        );

      }

    };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >

        <h2 className="text-3xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;