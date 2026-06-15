import { motion } from "framer-motion";
import { useState } from "react";

// ✅ IMPORT IMAGES
import s1 from "../assets/nasal.png";
import s2 from "../assets/Laryngoscopy.png";
import s3 from "../assets/Nose-Plastic-Surgery.png";
import s4 from "../assets/Hearing-aid.png";
import s5 from "../assets/Microscopy.png";
import s6 from "../assets/Thyroid.png";

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);

  const services = [
    {
      name: "Nasal Endoscopy",
      img: s1,
      desc: "Nasal endoscopy, also known as rhinoscopy, is a medical procedure used to examine the inside of the nasal passages and the nasopharynx (the area at the back of the nose). It involves using a thin, flexible tube called an endoscope, which has a light and a camera at its tip, to visualize the nasal cavity and surrounding structures.",
    },
    {
      name: "Laryngoscopy",
      img: s2,
      desc: "Laryngoscopy is a medical procedure used to examine the larynx, which is the area of the throat containing the vocal cords. It allows doctors to assess the structures and function of the larynx, including the vocal cords, epiglottis, and surrounding tissues. There are two main types of laryngoscopy: indirect laryngoscopy and direct laryngoscopy",
    },
    {
      name: "Nose Plastic Surgery",
      img: s3,
      desc: "Nose plastic surgery, also known as rhinoplasty, is a surgical procedure performed to reshape or reconstruct the nose. It is one of the most common cosmetic procedures and can be done for aesthetic purposes or to correct functional issues with the nose. Rhinoplasty can address various concerns",
    },
    {
      name: "Hearing Aid",
      img: s4,
      desc: "Hearing-related services and treatments are typically provided by specialized healthcare facilities such as Ear, Nose, and Throat (ENT) hospitals or clinics. These facilities have the expertise, equipment, and medical professionals to diagnose, treat, and manage various hearing disorders and conditions.",
    },
    {
      name: "Microscopic Surgery",
      img: s5,
      desc: "Vijay ENT Hospital is the best hospital for Microscopic ENT surgery. Advanced technology helps optimize results and ensure the safety and well-being of patients.",
    },
    {
      name: "Thyroid Treatment",
      img: s6,
      desc: "Hearing-related services and treatments are typically provided by specialized healthcare facilities such as Ear, Nose, and Throat (ENT) hospitals or clinics. These facilities have the expertise, equipment, and medical professionals to diagnose, treat, and manage various hearing disorders and conditions.",
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* 🔥 HERO */}
      <section className="text-center py-20 bg-teal-500 text-white">
        <h1 className="text-4xl md:text-5xl font-bold">
          We are know for treatment we offer.
        </h1>
        <p className="mt-4 text-lg">
          Our ENT Hospital offers a wide range of treatment to address various
          conditions related to the ear, nose, and throat.
        </p>
      </section>

      {/* 🔥 SERVICES GRID */}
      <section className="px-6 md:px-16 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {/* IMAGE */}
              <img src={service.img} className="h-56 w-full object-cover" />

              {/* TITLE */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-teal-600">
                  {service.name}
                </h3>
                <p className="text-sm ">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

   
    </div>
  );
}
