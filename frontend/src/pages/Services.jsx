import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// ✅ IMAGES
import s1 from "../assets/nasal-endo2.jpg";
import s2 from "../assets/laryngoscopy.jpg";
import s3 from "../assets/Nose-surgery.png";
import s4 from "../assets/Hearing-aid3.png";
import s5 from "../assets/microscopy1.png";
import s6 from "../assets/Tyroid1.png";

export default function Services() {
  const services = [
    { name: "Nasal Endoscopy", path: "/services/nasal-endoscopy", img: s1 },
    { name: "Laryngoscopy", path: "/services/laryngoscopy", img: s2 },
    { name: "Nose Plastic Surgery", path: "/services/nose-surgery", img: s3 },
    { name: "Hearing Aid", path: "/services/hearing-aid", img: s4 },
    { name: "Microscopic Surgery", path: "/services/microscopic", img: s5 },
    { name: "Thyroid", path: "/services/thyroid", img: s6 },
  ];

  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO */}
      <section className="bg-gradient-to-r from-teal-600 to-green-500 text-white text-center py-24">
        <motion.h1
          className="text-4xl md:text-5xl font-bold"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Our Services
        </motion.h1>

        <p className="mt-4 text-lg">
          Quality ENT care with modern treatment solutions
        </p>
      </section>

      {/* 🔥 SERVICES */}
      <section className="px-6 md:px-16 py-16">

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((s, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: i * 0.1 }}
            >
              {/* IMAGE */}
              <img
                src={s.img}
                alt={s.name}
                className="h-48 w-full object-cover"
              />

              {/* CONTENT */}
              <div className="p-6 text-center">
                <h2 className="text-lg font-semibold mb-3">
                  {s.name}
                </h2>

                <Link
                  to={s.path}
                  className="text-teal-600 font-medium hover:underline"
                >
                  View Details →
                </Link>
              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* 🔥 CTA */}
      <section className="px-6 md:px-16 py-16 text-center">

        <motion.div
          className="bg-teal-500 text-white p-10 rounded-xl shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold mb-3">
            Need Medical Help?
          </h2>

          <p>
            Contact us today for expert ENT consultation.
          </p>

          <button className="mt-5 bg-white text-teal-600 px-5 py-2 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

      </section>

    </div>
  );
}