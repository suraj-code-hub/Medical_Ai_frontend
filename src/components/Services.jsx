function Services() {
  const services = [
    {
      title: "AI Symptom Analysis",
      desc: "Enter your symptoms and get AI-powered health recommendations.",
    },
    {
      title: "Find Specialist Doctors",
      desc: "Discover doctors based on your illness and location.",
    },
    {
      title: "Online Appointment",
      desc: "Book appointments instantly without waiting in queues.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((item, index) => (
            <div
              key={index}
              className="bg-slate-100 p-6 rounded-xl shadow hover:shadow-lg duration-300"
            >
              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;