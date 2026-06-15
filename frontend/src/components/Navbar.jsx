import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const services = [
    { name: "Nasal Endoscopy", path: "/services/nasal-endoscopy" },
    { name: "Laryngoscopy", path: "/services/laryngoscopy" },
    { name: "Nose Plastic Surgery", path: "/services/nose-surgery" },
    { name: "Hearing Aid", path: "/services/hearing-aid" },
    { name: "Microscopic Surgery", path: "/services/microscopic" },
    { name: "Thyroid", path: "/services/thyroid" },
    { name: "Anesthesia", path: "/services/anesthesia" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">

        {/* 🔹 LOGO */}
        <Link to="/">
          <img src={logo} alt="logo" className="h-14 object-contain" />
        </Link>

        {/* 🔹 DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 text-lg font-medium text-gray-700 items-center">

          <li>
            <Link to="/" className="hover:text-teal-600">Home</Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-teal-600">About</Link>
          </li>

          {/* 🔥 SERVICES DROPDOWN */}
          <li
            className="relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <Link to="/services" className="hover:text-teal-600">
              Services
            </Link>

            {/* DROPDOWN */}
            {showDropdown && (
              <div className="absolute top-8 left-0 bg-white shadow-lg rounded-xl w-60 py-3 z-50">
                {services.map((s, i) => (
                  <Link
                    key={i}
                    to={s.path}
                    className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li>
            <Link to="/patients" className="hover:text-teal-600">
              Patients
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-teal-600">
              Contact
            </Link>
          </li>

        </ul>

        {/* 🔹 BUTTON */}
        <div className="hidden md:block">
          <button className="bg-gradient-to-r from-teal-400 to-green-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition">
            Book Appointment
          </button>
        </div>

        {/* 🔹 MOBILE ICON */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* 🔹 MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 shadow">

          <ul className="flex flex-col gap-4 text-gray-700">

            <li>
              <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            </li>

            <li>
              <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            </li>

            {/* 🔥 SERVICES LIST IN MOBILE */}
            <li className="font-semibold">Services</li>

            {services.map((s, i) => (
              <li key={i} className="ml-4">
                <Link to={s.path} onClick={() => setIsOpen(false)}>
                  {s.name}
                </Link>
              </li>
            ))}

            <li>
              <Link to="/patients" onClick={() => setIsOpen(false)}>
                Patients Corner
              </Link>
            </li>

            <li>
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </li>

          </ul>

          <button className="mt-4 w-full bg-teal-500 text-white py-2 rounded-lg">
            Book Appointment
          </button>

        </div>
      )}
    </nav>
  );
}