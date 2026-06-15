import { motion } from "framer-motion";

// ✅ IMAGES
import img1 from "../../assets/Nose-surgery.png";
import img2 from "../../assets/Nose-surgery.png";
import img3 from "../../assets/Nose-surgery.png";

export default function NoseSurgery() {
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
            Nose Plastic Surgery
          </motion.h1>

          <p className="mt-4 text-lg">Enhance appearance & improve breathing</p>
        </div>
      </section>

      {/* 🔥 INTRO */}
      <section className="px-6 md:px-16 py-16 max-w-5xl mx-auto text-center">
        <motion.p
          className="text-gray-600 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Nose plastic surgery, also known as rhinoplasty, is a surgical
          procedure performed to reshape or reconstruct the nose. It is one of
          the most common cosmetic procedures and can be done for aesthetic
          purposes or to correct functional issues with the nose. Rhinoplasty
          can address various concerns Nose plastic surgery, also known as
          rhinoplasty, is a surgical procedure performed to reshape or
          reconstruct the nose. It is one of the most common cosmetic procedures
          and can be done for aesthetic purposes or to correct functional issues
          with the nose.
        </motion.p>
      </section>

      {/* 🔥 WHAT IT TREATS */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          What Can Be Corrected?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Size & Proportion",
              desc: "Adjust nose size for better facial balance.",
            },
            {
              title: "Nasal Bridge",
              desc: "Remove humps or smooth depressions.",
            },
            {
              title: "Nasal Tip",
              desc: "Refine shape, projection, or rotation.",
            },
            {
              title: "Nostrils",
              desc: "Improve symmetry and size of nostrils.",
            },
            {
              title: "Breathing Issues",
              desc: "Correct deviated septum or airway problems.",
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
          Procedure Overview
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt="rhinoplasty"
              className="rounded-xl shadow-lg hover:scale-105 transition"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </section>

      {/* 🔥 PROCEDURE DETAILS */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Procedure Details</h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Rhinoplasty involves making incisions inside the nose or sometimes
            externally (open rhinoplasty). The surgeon reshapes the bone and
            cartilage to achieve the desired appearance and function.
          </p>

          <p className="text-gray-600 leading-relaxed">
            After the procedure, the nose is supported with a splint or packing
            to aid healing. The results improve both aesthetics and breathing.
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

          <p>Get expert advice for nose reshaping and breathing correction.</p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>
      </section>
    </div>
  );
}
