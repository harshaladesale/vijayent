import { motion } from "framer-motion";

// ✅ IMPORT IMAGES
import mainDoc from "../assets/doctor.png";

import d1 from "../assets/dr1.jpg";
import d2 from "../assets/dr2.jpg";
// import d3 from "../assets/g3.jpg";
import d4 from "../assets/dr4.jpg";
import d5 from "../assets/dr5.jpg";

export default function About() {
  const doctors = [
    {
      name: "Dr. Vijay Jadhav",
      img: d1,
      edu: "MS ( ENT ), DORL,MCPS,MNAMS",
      info: "Expert in ENT treatments with 30+ years experience."
    },
    {
      name: "Dr. Padmashree Jadhav",
      img: d2,
      edu: "MD ( Anesthesia )",
      info: "Conducts all major and complicated surgeries from Newborn to Geriatric patients. Passed MD in anesthesia in 1992 from KEM Hospital.Passed DA in 1991."
    },
    {
      name: "Dr. Vaishnavi Ajinkya Jadhav",
      
      edu: "MS (ENT)",
      info: "Has completed Diplomat of national board in 2022.Has worked in BMC Major hospital Kurla Bhabha hospital at Kurla and Saint Baptist Hospital at Bangalore Has worked in BMC major Hospitals HBD TRAUMA Hospital, Jogeshwari. Worked in BDBA Shatabdi Hospital, Kandivali Conducts all major and complicated surgeries from Newborn to Geriatric patient"
    },
    {
      name: "Dr. Ajinkya Jadhav",
      img: d4,
      edu: "MS (ENT)",
      info: "Passed his MS in ENT from KLE Hospital Belgaum in 2022.Has worked in BMC major Hospitals HBD TRAUMA Hospital, Jogeshwari. Worked in BDBA Shatabdi Hospital, Kandivali"
    },
    {
      name: "Dr. Abhijay Jadhav",
      img: d5,
      edu: "MBBS",
      info: "Passed his MBBS in 2020.Has worked in Bethany Hospital Thane & Fortis Hospital Mulund as a junior Resident."
    }
  ];

  return (
    <div className="bg-gray-50">

      {/* 🔥 HERO */}
      <section className="bg-gradient-to-r from-teal-600 to-green-500 text-white text-center py-20">
        <motion.h1
          className="text-4xl md:text-5xl font-bold"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About Us
        </motion.h1>

        <p className="mt-4 text-lg">
          Committed to serve patients
        </p>
      </section>

      {/* 🔥 DOCTOR SECTION */}
      <section className="px-6 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <motion.img
          src={mainDoc}
          alt="doctor"
          className="rounded-2xl shadow-lg"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-lg text-red-400">About</span> Dr. Vijay Jadhav 
          </h2>

          <p className="text-gray-600 mb-4">
            Dr. Vijay Jadhav is an ENT specialist and the proud owner of his own hospital in the suburb of Virar in Mumbai. Dr. Jadhav’s passion for medicine was sparked at a young age by two doctors who played a pivotal role in shaping his future. The first was Dr. N.P. Galwanka popularly known as Dr. Naru he was MBBS holder, a general practitioner who practiced in Dr. Jadhav’s neighborhood. Dr. Naru’s commitment to his patients left a lasting impression on young Vijay. Watching Dr. Naru work tirelessly to care for his patients, even in difficult circumstances, inspired Dr. Vijay Jadhav to pursue a career in medicine. 
          </p>

          <p className="text-gray-600 mb-4">
           The second doctor who had a significant impact on Dr. Vijay Jadhav was Dr ABR Desai from Mumbai an ENT specialist who practiced in a nearby village. Dr. was the only ENT specialist in the area, and he was known for his compassionate and patient-centered approach to medicine. Very famous doctor who convinced and guided Dr Jadhav about value and prospects of ENT.
          </p>
          <p className="text-gray-600 mb-4">
          Today, Dr. Jadhav’s hospital is one of the most well-regarded healthcare facilities in the Virar area. He and his team of skilled medical professionals provide a wide range of services, including hearing tests, allergy testing, treatment for throat and sinus infections. and more. Dr. Jadhav’s commitment to his patients and his passion for medicine are a testament to the impact that a dedicated and compassionate doctor can have on his community 
          </p>

          <ul className="mt-6 space-y-2">
            <li>✔ 30+ Years Experience</li>
            <li>✔ Advanced Equipment</li>
            <li>✔ Expert Doctors</li>
            <li>✔ Patient-Centered Care</li>
          </ul>
        </motion.div>
      </section>

      {/* 🔥 EXPERTS SECTION */}
      <section className="px-6 md:px-16 py-16 bg-white">

        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Our Experts
        </motion.h2>

        <p className="text-center text-gray-600 mt-2">
          Meet Our Doctors
        </p>

        <p className="text-center text-gray-500 mt-2 mb-10">
          Our team of highly skilled ENT specialists is dedicated to providing exceptional care.
        </p>

        {/* 🔹 DOCTORS GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">

          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              className="bg-gray-50 rounded-xl shadow hover:shadow-xl transition overflow-hidden text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={doc.img}
                alt="doctor"
                className="h-60 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg text-teal-600">
                  {doc.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {doc.edu}
                </p>

                <p className="text-sm text-gray-600 mt-2">
                  {doc.info}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </section>

    </div>
  );
}