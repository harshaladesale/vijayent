import { motion } from "framer-motion";

// ✅ IMPORT IMAGES
import img1 from "../../assets/nasal-endo.jpg";
import img2 from "../../assets/nasal-endo1.jpg";
import img3 from "../../assets/nasal-endo2.jpg";

export default function NasalEndoscopy() {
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
            Nasal Endoscopy
          </motion.h1>

          <p className="mt-4 text-lg">
            Advanced diagnosis for nasal & sinus conditions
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
          Nasal endoscopy, also known as rhinoscopy, is a medical procedure used
          to examine the inside of the nasal passages and the nasopharynx. It
          uses a thin, flexible tube called an endoscope with a light and camera
          to visualize the nasal cavity and surrounding structures.
        </motion.p>

      </section>

      {/* 🔥 CONDITIONS */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <h2 className="text-3xl font-bold text-center mb-12">
          Conditions Diagnosed
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            "Chronic Sinusitis",
            "Nasal Polyps",
            "Deviated Septum",
            "Allergies",
            "Foreign Bodies",
            "Tumors or Masses",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-xl text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="font-semibold">{item}</h3>
            </motion.div>
          ))}

        </div>
      </section>

      {/* 🔥 IMAGE GALLERY */}
      <section className="px-6 md:px-16 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Procedure Overview
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="procedure"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}

        </div>
      </section>

      {/* 🔥 DETAILS */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold mb-6">
            Procedure Details
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Nasal endoscopy helps diagnose and evaluate conditions affecting
            the nose and sinuses. It is a minimally invasive procedure that
            provides clear visualization of internal nasal structures.
          </p>

          <p className="text-gray-600 leading-relaxed">
            The procedure is generally well-tolerated and causes minimal
            discomfort. After examination, the endoscope is removed, and
            patients may experience temporary nasal congestion, minor bleeding,
            or watery discharge.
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
            Book Your Consultation
          </h2>

          <p>
            Get expert diagnosis and treatment for nasal conditions.
          </p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

      </section>

    </div>
  );
}