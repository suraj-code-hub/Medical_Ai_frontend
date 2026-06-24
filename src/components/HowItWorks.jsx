function HowItWorks() {
  const steps = [
    "Create Account",
    "Enter Symptoms",
    "AI Analyzes Symptoms",
    "Find Best Doctors",
    "Book Appointment",
  ];

  return (
    <section className="py-16 bg-slate-100">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-5 gap-6">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <div className="text-3xl font-bold text-blue-600 mb-4">
                {index + 1}
              </div>

              <p className="font-medium">
                {step}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;