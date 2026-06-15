import { motion } from "framer-motion";

// ✅ IMAGES
import img1 from "../../assets/Hearing-Aid.jpg";
import img2 from "../../assets/Hearing-aid2.png";
import img3 from "../../assets/Hearing-aid3.png";

export default function HearingAid() {
  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO */}
      <section
        className="relative text-white text-center py-28"
        style={{
          backgroundImage: `url(${img1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10">
          <motion.h1
            className="text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Hearing Care Services
          </motion.h1>

          <p className="mt-4 text-lg">
            Complete diagnosis, treatment & hearing solutions
          </p>
        </div>
      </section>

      {/* 🔥 INTRO */}
      <section className="px-6 md:px-16 py-16 max-w-5xl mx-auto text-center">

        <motion.p
          className="text-gray-600 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Hearing-related services are provided by specialized ENT hospitals
          with expert doctors, advanced equipment, and comprehensive care
          for diagnosing and managing hearing disorders.
        </motion.p>

      </section>

      {/* 🔥 SERVICES GRID */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Hearing Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "Diagnostic Services",
              desc: "Advanced tests like audiometry, OAE, ABR, and balance assessment.",
            },
            {
              title: "Hearing Aid Services",
              desc: "Evaluation, fitting, and maintenance of hearing aids.",
            },
            {
              title: "Cochlear Implant",
              desc: "Complete care from evaluation to surgery and rehabilitation.",
            },
            {
              title: "Tinnitus Management",
              desc: "Treatment for ringing in ears using therapy and counseling.",
            },
            {
              title: "Balance Disorders",
              desc: "Diagnosis and treatment for dizziness and imbalance issues.",
            },
            {
              title: "Ear Surgeries",
              desc: "Procedures like tympanoplasty, stapedectomy, and mastoidectomy.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-2 text-teal-600">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}

        </div>

      </section>

      {/* 🔥 IMAGE GALLERY */}
      <section className="px-6 md:px-16 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Advanced Hearing Care
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="hearing"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}

        </div>
      </section>

      {/* 🔥 DETAILED SECTION */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <div className="max-w-5xl mx-auto space-y-6">

          <h2 className="text-3xl font-bold">
            Detailed Care & Treatment
          </h2>

          <p className="text-gray-600">
            ENT hospitals provide a wide range of diagnostic services including
            pure-tone audiometry, speech audiometry, tympanometry, OAE, ABR,
            and balance testing to accurately diagnose hearing conditions.
          </p>

          <p className="text-gray-600">
            Hearing aid services include evaluation, fitting, and continuous
            support by audiologists to ensure optimal hearing performance.
          </p>

          <p className="text-gray-600">
            Specialized treatments like cochlear implants, tinnitus management,
            and pediatric audiology ensure complete care for all age groups.
          </p>

        </div>

      </section>

      {/* 🔥 CTA */}
      <section className="px-6 md:px-16 py-20 text-center">

        <motion.div
          className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-10 rounded-2xl shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Improve Your Hearing Today
          </h2>

          <p>
            Get expert consultation and advanced hearing solutions.
          </p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

      </section>

    </div>
  );
}