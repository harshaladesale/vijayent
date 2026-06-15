import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1f2937] text-white pt-16 pb-6 px-6 md:px-16">

      <div className="grid md:grid-cols-4 gap-10">

        {/* 🔹 ABOUT */}
        <div>
          <h2 className="text-teal-400 text-xl font-semibold mb-4">
            About Us
          </h2>

          <p className="text-gray-300">
            Our ENT Hospital offers a wide range of treatment to address
            conditions related to ear, nose, and throat.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-3 mt-6">
            <a href="#" className="bg-teal-500 p-3 rounded hover:bg-teal-600">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-teal-500 p-3 rounded hover:bg-teal-600">
              <FaTwitter />
            </a>
            <a href="#" className="bg-teal-500 p-3 rounded hover:bg-teal-600">
              <FaYoutube />
            </a>
            <a href="#" className="bg-teal-500 p-3 rounded hover:bg-teal-600">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* 🔹 USEFUL LINKS */}
        <div>
          <h2 className="text-teal-400 text-xl font-semibold mb-4">
            Useful Links
          </h2>

          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-teal-400">• Home</Link></li>
            <li><Link to="/about" className="hover:text-teal-400">• About</Link></li>
            <li><Link to="/services" className="hover:text-teal-400">• Services</Link></li>
            <li><Link to="/contact" className="hover:text-teal-400">• Contact</Link></li>
            <li><Link to="/gallery" className="hover:text-teal-400">• Gallery</Link></li>
          </ul>
        </div>

        {/* 🔹 SERVICES */}
        <div>
          <h2 className="text-teal-400 text-xl font-semibold mb-4">
            Our Services
          </h2>

          <ul className="space-y-2 text-gray-300">
            <li><Link to="/services/nasal-endoscopy" className="hover:text-teal-400">•Nasal Endoscopy</Link> </li>
            <li><Link to="/services/laryngoscopy" className="hover:text-teal-400">•Laryngoscopy</Link> </li>
            <li><Link to="/services/microscopic" className="hover:text-teal-400">•Microscopic Surgery</Link> </li>
            <li><Link to="/services/nose-surgery" className="hover:text-teal-400">•Nose Plastic Surgery</Link> </li>
            <li><Link to="/services/hearing-aid" className="hover:text-teal-400">•Hearing Aid</Link> </li>
           </ul>
        </div>

        {/* 🔹 CONTACT */}
        <div>
          <h2 className="text-teal-400 text-xl font-semibold mb-4">
            Our Presence
          </h2>

          <p className="text-gray-300 flex gap-2">
            <FaMapMarkerAlt className="mt-1" />
            Agashi Road, Near Woodland Theatre, Virar West, Maharashtra 401303
          </p>

          <p className="text-gray-300 mt-4 flex gap-2">
            <FaPhoneAlt className="mt-1" />
            +91 90964 36264
          </p>
        </div>

      </div>

      {/* 🔻 BOTTOM */}
      <div className="border-t border-gray-600 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400">

        <p>
          Copyright © Vijay ENT Hospital 2026
        </p>

        <p className="mt-3 md:mt-0">
          Designed & Developed By <a className="text-teal-400" href="https://localvocalizetechnology.tech/">Localvocalize</a> 
        </p>

      </div>

    </footer>
  );
}