import { motion } from "framer-motion";

// ✅ IMAGES
import img1 from "../../assets/laryngoscopy.jpg";
import img2 from "../../assets/laryngoscopy.jpg";
import img3 from "../../assets/laryngoscopy.jpg";

export default function Thyroid() {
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
            Thyroid Care
          </motion.h1>

          <p className="mt-4 text-lg">
            Diagnosis and treatment of thyroid disorders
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
          The thyroid, a small butterfly-shaped gland below the Adam’s apple,
          produces hormones that regulate metabolism, energy, growth, and
          development. Thyroxine (T4) and triiodothyronine (T3) are the main
          hormones.
        </motion.p>
      </section>

      {/* 🔥 KEY FUNCTIONS */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Key Functions</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Metabolism control & weight balance",
            "Growth and brain development",
            "Body temperature regulation",
            "Heart function regulation",
            "Muscle strength & coordination",
            "Digestive system function",
            "Menstrual cycle regulation",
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

      {/* 🔥 IMAGE GALLERY */}
      <section className="px-6 md:px-16 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Thyroid Care & Treatment
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="thyroid"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </section>

      {/* 🔥 THYROID ISSUES */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          Common Thyroid Issues
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Hypothyroidism",
              desc: "Low hormone levels causing fatigue, weight gain, cold intolerance, and dry skin.",
            },
            {
              title: "Hyperthyroidism",
              desc: "Excess hormones leading to weight loss, rapid heartbeat, anxiety, and heat intolerance.",
            },
            {
              title: "Goitre",
              desc: "Enlargement of the thyroid due to iodine deficiency or inflammation.",
            },
            {
              title: "Thyroid Nodules",
              desc: "Abnormal growths in the thyroid that may require further evaluation.",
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

      {/* 🔥 DIAGNOSIS & TREATMENT */}
      <section className="px-6 md:px-16 py-16">
        <div className="max-w-5xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold">Diagnosis & Treatment</h2>

          <p className="text-gray-600">
            Diagnosis includes physical examination, blood tests, and imaging
            such as ultrasound or scans to evaluate thyroid function.
          </p>

          <p className="text-gray-600">
            Treatment depends on the condition. Hypothyroidism is treated with
            hormone replacement, while hyperthyroidism may require medication,
            radioactive iodine, or surgery.
          </p>

          <p className="text-gray-600">
            Thyroid nodules may require biopsy or surgical removal depending on
            their nature.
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
          <h2 className="text-3xl font-bold mb-4">Get Expert Thyroid Care</h2>

          <p>Early diagnosis and treatment ensure better health outcomes.</p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>
      </section>
    </div>
  );
}
