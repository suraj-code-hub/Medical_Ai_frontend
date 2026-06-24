import Navbar from "../components/Navbar";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen flex items-center bg-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-6xl font-bold leading-tight">
                Find The Right Doctor With AI
              </h1>

              <p className="text-gray-600 mt-6 text-lg">
                Describe your symptoms and get AI powered doctor
                recommendations.
              </p>

              <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl">
                Get Started
              </button>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                alt="doctor"
                className="rounded-3xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <Services />

      <HowItWorks />
      <Footer />
    </>
  );
}

export default Home;
