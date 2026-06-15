import { motion } from "framer-motion";

// ✅ IMAGES
import img1 from "../../assets/Anthesia.jpg";
import img2 from "../../assets/Anthesia.jpg";

export default function Anesthesia() {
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
            Anesthesia Services
          </motion.h1>

          <p className="mt-4 text-lg">
            Safe & comfortable surgical experience
          </p>
        </div>
      </section>

      {/* 🔥 CONTENT */}
      <section className="px-6 md:px-16 py-16 max-w-5xl mx-auto text-center">

        <motion.p
          className="text-gray-600 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          ENT surgery centers provide dedicated anesthesia services handled
          by qualified anesthesiologists. They ensure the safe administration
          of anesthesia and continuously monitor the patient’s vital signs
          throughout the surgical procedure.
        </motion.p>

      </section>

      {/* 🔥 FEATURES */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <h2 className="text-3xl font-bold text-center mb-12">
          Key Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            "Experienced anesthesiologists",
            "Safe anesthesia administration",
            "Continuous patient monitoring",
            "Advanced medical equipment",
            "Pain-free surgical experience",
            "Post-surgery recovery care",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-5 rounded-xl shadow text-center hover:shadow-xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
            >
              ✔ {item}
            </motion.div>
          ))}

        </div>

      </section>

      {/* 🔥 IMAGE SECTION */}
      <section className="px-6 md:px-16 py-16">

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {[img1, img2].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="anesthesia"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
            />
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
            Safe Surgical Care
          </h2>

          <p>
            Your safety and comfort are our top priorities.
          </p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

      </section>

    </div>
  );
}