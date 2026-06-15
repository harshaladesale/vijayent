import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import bg from "../assets/clinic.png"; // 👉 background image

// 🔥 COUNT ANIMATION COMPONENT
function Counter({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
}

export default function VisionMission() {
  return (
    <section
      className="relative py-20 px-6 md:px-16 text-white"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔥 DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">
        {/* 🔥 TITLE */}
        <motion.h2
          className="text-center text-4xl font-bold mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Every month, we do new experiments.
        </motion.h2>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Our Vision",
              text: "Our vision is to create a healing environment that fosters trust, compassion, and innovation, ensuring the highest quality of care for our patients.",
            },
            {
              title: "Our Mission",
              text: "Our mission at the ENT Hospital is to provide exceptional and comprehensive ear, nose, and throat care to our patients. key elements that guide our everyday practices and decision-making are",
            },
            {
              title: "Our Motto",
              text: "The motto of Vijay Jadhav ENT (Ear, Nose, and Throat) is to promote comprehensive care and specialized treatment for disorders and conditions affecting the ear, nose, and throat regions. With a focus on improving the quality of life for patients, It encompasses the principles of expertise, compassion, and innovation.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-teal-300">
                {item.title}
              </h3>
              <p className="text-gray-200">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* 🔥 STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-amber-50">
          {[
            { num: 400000, label: "Happy Patients" },
            { num: 8000, label: "Surgery Done" },
            { num: 2500, label: "Endoscopy Performed" },
            { num: 2000, label: "Hearing Aid Fitting" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow border border-white/20"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-teal-500">
                <Counter target={item.num} />+
              </h2>
              <p className="mt-2 text-gray-900">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
