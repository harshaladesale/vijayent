import { motion } from "framer-motion";

// ✅ IMPORT IMAGES
import img1 from "../../assets/laryngoscopy.jpg";
import img2 from "../../assets/Laryngoscopy.png";
// import img3 from "../../assets/g3.jpg";

export default function Laryngoscopy() {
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
            Laryngoscopy
          </motion.h1>

          <p className="mt-4 text-lg">
            Detailed examination of the throat & vocal cords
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
          Laryngoscopy is a medical procedure used to examine the larynx,
          which contains the vocal cords. It helps doctors assess the
          structure and function of the throat, including the vocal cords,
          epiglottis, and surrounding tissues.
        </motion.p>

      </section>

      {/* 🔥 TYPES */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <h2 className="text-3xl font-bold text-center mb-12">
          Types of Laryngoscopy
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {/* INDIRECT */}
          <motion.div
            className="bg-gray-100 p-6 rounded-xl shadow"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-xl font-semibold mb-3">
              Indirect Laryngoscopy
            </h3>

            <p className="text-gray-600">
              A simple procedure where a small mirror is used to reflect
              light into the throat. The doctor observes the larynx indirectly.
            </p>
          </motion.div>

          {/* DIRECT */}
          <motion.div
            className="bg-gray-100 p-6 rounded-xl shadow"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-xl font-semibold mb-3">
              Direct Laryngoscopy
            </h3>

            <p className="text-gray-600">
              Uses a laryngoscope to provide a detailed and magnified
              view of the larynx. Usually performed under anesthesia.
            </p>
          </motion.div>

        </div>

        {/* SUB TYPES */}
        <div className="grid md:grid-cols-2 gap-8 mt-10 max-w-6xl mx-auto">

          {/* FLEXIBLE */}
          <motion.div
            className="bg-teal-50 p-6 rounded-xl shadow"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-lg font-semibold mb-3 text-teal-600">
              Flexible Laryngoscopy
            </h3>

            <p className="text-gray-600">
              Uses a thin flexible tube with a camera inserted through
              the nose or mouth. Usually done without sedation.
            </p>
          </motion.div>

          {/* RIGID */}
          <motion.div
            className="bg-teal-50 p-6 rounded-xl shadow"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-lg font-semibold mb-3 text-teal-600">
              Rigid Laryngoscopy
            </h3>

            <p className="text-gray-600">
              Uses a rigid metal tube for a clearer and wider view.
              Requires anesthesia or sedation.
            </p>
          </motion.div>

        </div>

      </section>

      {/* 🔥 IMAGE GALLERY */}
      <section className="px-6 md:px-16 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Procedure Overview
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[img1, img2].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="laryngoscopy"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}

        </div>
      </section>

      {/* 🔥 CONDITIONS */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <h2 className="text-3xl font-bold mb-10 text-center">
          Conditions Diagnosed
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {[
            "Hoarseness or voice changes",
            "Vocal cord disorders (polyps, nodules, paralysis)",
            "Laryngeal tumors or growths",
            "Inflammation or infection",
            "Airway assessment during intubation",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-4 rounded-lg shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              ✔ {item}
            </motion.div>
          ))}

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
            Get expert evaluation for voice and throat problems.
          </p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

      </section>

    </div>
  );
}