import { motion } from "framer-motion";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔥 HERO */}
      <section className="bg-gradient-to-r from-teal-600 to-green-500 text-white text-center py-20">
        <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="mt-4 text-lg">
          Get in touch with us for appointments and queries
        </p>
      </section>

      {/* 🔥 CONTACT SECTION */}
      <section className="px-6 md:px-16 py-16 grid md:grid-cols-2 gap-10">

        {/* 🔹 LEFT: INFO */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold">Get In Touch</h2>

          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-teal-500 text-xl mt-1" />
            <p className="text-gray-700">
              Agashi Road, Veer Savarkar Marg, Near Woodland Theatre,  
              Virar West, Maharashtra 401303
            </p>
          </div>

          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-teal-500" />
            <p className="text-gray-700">+91 90964 36264</p>
          </div>

          <div className="flex items-center gap-4">
            <FaEnvelope className="text-teal-500" />
            <p className="text-gray-700">vijayenthosp@gmail.com</p>
          </div>

          {/* 🔥 MAP */}
          <div className="mt-6">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d457717.38114620035!2d72.80843!3d19.452951!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a986c627e767%3A0x4cbed9e8049a85e4!2sDr%20Vijay%20S%20Jadhav%20ENT%20Hospital!5e1!3m2!1sen!2sin!4v1777894948340!5m2!1sen!2sin"
              className="w-full h-64 rounded-xl border"
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>

        {/* 🔹 RIGHT: FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-2xl shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6">Send Message</h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
            />

            <input
              type="tel"
              placeholder="Your Phone"
              className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition"
            >
              Send Message
            </button>

          </form>
        </motion.div>

      </section>
    </div>
  );
}