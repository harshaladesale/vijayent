import { motion } from "framer-motion";
import heroImg from "../assets/patient-corner.jpg";
import {
  FaHospital,
  FaUserFriends,
  FaHandsHelping,
  FaFileMedical,
} from "react-icons/fa";

// ✅ IMAGES
import eduImg from "../assets/clinic.png";
import collabImg from "../assets/patient-corner.jpg";

export default function Patients() {
  return (
    <div className="bg-gray-50">
      <section
        className="relative text-white text-center py-28 overflow-hidden"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* 🔥 DARK OVERLAY */}
        <div className="absolute "></div>

        {/* 🔥 CONTENT */}
        <div className="relative z-10">
          <motion.h1
            className="text-4xl md:text-6xl font-bold"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Patient Corner
          </motion.h1>

          <p className="mt-4 text-lg">
            Clear guidance for a smooth hospital experience
          </p>
        </div>

        {/* 🔥 OPTIONAL GLOW EFFECT */}
        <div className="absolute w-72 h-72 bg-teal-400/30 rounded-full blur-3xl top-[-50px] left-[-50px]"></div>
        <div className="absolute w-72 h-72 bg-green-400/30 rounded-full blur-3xl bottom-[-50px] right-[-50px]"></div>
      </section>
      {/* 🔥 DURING ADMISSION */}
      <section className="px-6 md:px-16 py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          During Admission
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            "Doctor’s note for planned cases",
            "Reservation deposit vouchers",
            "Confirm deposit/payment mode",
            "Patient Registration Number (if available)",
            "Declaration for hospital charges",
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-4 bg-gradient-to-r from-gray-50 to-gray-100 p-5 rounded-xl shadow hover:shadow-xl transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="bg-teal-500 text-white p-3 rounded-full">
                <FaHospital />
              </div>
              <p className="font-medium">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>
      {/* 🔥 VISITORS POLICY */}
      <section className="px-6 md:px-16 py-20">
        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10 text-center border-t-4 border-teal-500"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          <FaUserFriends className="text-5xl text-teal-500 mx-auto mb-6" />

          <h2 className="text-3xl font-bold mb-4">Visitors Policy</h2>

          <p className="text-gray-600 mb-4">
            Visiting hours are restricted to maintain safety and comfort.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-10 font-semibold text-lg">
            <span>Morning: 11:00 AM – 1:00 PM</span>
            <span>Evening: 6:00 PM – 7:00 PM</span>
          </div>

          <p className="mt-6 text-gray-600">
            Only one attendant is allowed. We appreciate your cooperation.
          </p>
        </motion.div>
      </section>
      {/* 🔥 EDUCATION + COLLABORATION */}
      <section className="px-6 md:px-16 py-20 bg-gradient-to-r from-gray-50 to-white">
        <div className="grid md:grid-cols-2 gap-10">
          {/* EDUCATION */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-xl group"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img
              src={eduImg}
              className="h-96 w-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute flex flex-col justify-end p-6 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FaFileMedical /> Patient Education
              </h2>
              <p className="text-sm mt-2">
                Complete guidance about procedures, care, risks, and recovery.
              </p>
            </div>
          </motion.div>

          {/* COLLABORATION */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-xl group"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img
              src={collabImg}
              className="h-96 w-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute  flex flex-col justify-end p-6 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FaHandsHelping /> Collaboration
              </h2>
              <p className="text-sm mt-2">
                Working with specialists to deliver complete ENT care.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
       <section className="px-6 md:px-16 py-20 bg-white">
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* 🔥 PATIENT EDUCATION */}
          <motion.div
            className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-xl transition border-l-4 border-teal-500"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <FaFileMedical className="text-2xl text-teal-500" />
              <h2 className="text-2xl font-bold">
                Patient Education & Support
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Vijay ENT Hospital surgery facilities often provide patient
              education and support services to ensure that patients are
              well-informed about their procedure, postoperative care
              instructions, and potential risks and benefits. They may also
              offer resources for patients to contact if they have any questions
              or concerns before or after surgery.
            </p>
          </motion.div>

          {/* 🔥 COLLABORATION */}
          <motion.div
            className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-xl transition border-l-4 border-green-500"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <FaHandsHelping className="text-2xl text-green-500" />
              <h2 className="text-2xl font-bold">
                Collaboration with Specialists
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Vijay ENT Hospital surgery centers may have established
              collaborations with other specialists or departments within the
              healthcare system. This ensures comprehensive care and better
              treatment outcomes for patients.
            </p>
          </motion.div>
        </div>
      </section>
      {/* 🔥 HELP CTA */}
      <section className="px-6 md:px-16 py-20 text-center">
        <motion.div
          className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-10 rounded-2xl shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">Need Help?</h2>

          <p className="max-w-xl mx-auto">
            Have any doubt related to Ear, Nose & Throat? Our team is ready to
            help you anytime.
          </p>

          <button className="mt-6 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Contact Us
          </button>
        </motion.div>
      </section>

     
    </div>
  );
}
