import { motion } from "framer-motion";

// ✅ IMAGES
import img1 from "../../assets/nasal-endo.jpg";
import img2 from "../../assets/nasal-endo1.jpg";
import img3 from "../../assets/nasal-endo2.jpg";

export default function Microscopic() {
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
            Microscopic Surgery
          </motion.h1>

          <p className="mt-4 text-lg">Advanced precision ENT procedures</p>
        </div>
      </section>

      {/* 🔥 INTRO */}
      <section className="px-6 md:px-16 py-16 max-w-5xl mx-auto text-center">
        <motion.p
          className="text-gray-600 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Vijay ENT Hospital is the best hospital for Microscopic ENT surgery.
          Advanced technology helps optimize results and ensure the safety and
          well-being of patients.The use of a surgical microscope provides
          several advantages during ENT surgery:
        </motion.p>
      </section>

      {/* 🔥 FEATURES */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Key Advantages</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Enhanced Visualization",
              desc: "High magnification allows surgeons to see intricate details clearly.",
            },
            {
              title: "Improved Precision",
              desc: "Enables accurate surgical procedures and protects healthy tissue.",
            },
            {
              title: "Minimally Invasive",
              desc: "Smaller incisions lead to faster recovery and less discomfort.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-6 rounded-xl shadow text-center hover:shadow-xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-3 text-teal-600">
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
          Surgical Precision in Action
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </section>

      {/* 🔥 PROCEDURES */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          Microscopic ENT Procedures
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Microscopic Ear Surgery",
              desc: "Includes tympanoplasty, stapedectomy, and cochlear implantation.",
            },
            {
              title: "Microscopic Sinus Surgery",
              desc: "Used for sinusitis, nasal polyps, and septal correction.",
            },
            {
              title: "Microscopic Laryngeal Surgery",
              desc: "Treatment for vocal cord nodules, polyps, and cysts.",
            },
            {
              title: "Microscopic Neck Surgery",
              desc: "Includes thyroidectomy and parotid gland surgery.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-xl"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-xl font-semibold mb-2 text-teal-600">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🔥 DETAILS */}
      <section className="px-6 md:px-16 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Why Choose Microscopic Surgery?
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            The use of a surgical microscope provides better visualization,
            allowing surgeons to perform complex procedures with high accuracy.
          </p>

          <p className="text-gray-600 leading-relaxed">
            This results in improved outcomes, reduced complications, and faster
            recovery times for patients.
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
          <h2 className="text-3xl font-bold mb-4">Book Your Consultation</h2>

          <p>Experience advanced ENT care with precision technology.</p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>
      </section>
    </div>
  );
}
