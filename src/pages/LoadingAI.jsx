
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LoadingAI() {

  const navigate =
    useNavigate();

  useEffect(() => {

    setTimeout(() => {

      navigate(
        "/ai-result"
      );

    }, 3000);

  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">

      <div className="animate-spin rounded-full h-24 w-24 border-b-4 border-blue-600"></div>

      <h1 className="text-3xl font-bold mt-6">
        AI Analyzing...
      </h1>

    </div>
  );
}

export default LoadingAI;
