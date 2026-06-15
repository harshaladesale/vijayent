import { motion } from "framer-motion";

// ✅ IMPORT IMAGES
import g1 from "../assets/nasal.png";
import g2 from "../assets/Laryngoscopy.png";
import g3 from "../assets/Nose-Plastic-Surgery.png";
import g4 from "../assets/Hearing-aid.png";
import g5 from "../assets/Microscopy.png";
import g6 from "../assets/Thyroid.png";
import g7 from "../assets/doctor.png";
import g8 from "../assets/clinic.png";

export default function Gallery() {
  const images = [g1, g2, g3, g4, g5, g6, g7, g8];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔥 HERO */}
      <section className="bg-teal-500 text-white text-center py-10">
        <h1 className="text-4xl md:text-5xl font-bold">
          Our Gallery
        </h1>
        <p className="mt-4 text-lg">
          Explore our hospital environment & treatments
        </p>
      </section>

      {/* 🔥 GALLERY GRID */}
      <section className="px-6 md:px-16 py-16">

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {images.map((img, i) => (
            <motion.div
              key={i}
              className="relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={img}
                alt="gallery"
                className="w-full h-64 object-cover"
              />

              {/* 🔥 OVERLAY */}
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
                <p className="text-white font-semibold text-lg">
                  View
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </section>

    </div>
  );
}