import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-600">
          MediAI
        </h1>

        <div className="space-x-5">
          <Link to="/">
            Home
          </Link>

          <Link to="/login">
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Signup
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;