import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function FloatingIcons() {
  const [showTop, setShowTop] = useState(false);

  // 🔥 SHOW SCROLL TOP BUTTON
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 SCROLL TO TOP
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>

      {/* 🔥 LEFT SIDE SOCIAL ICONS */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">

        <a
          href="https://wa.me/91929179758"
          target="_blank"
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.facebook.com/people/VIJAY-ENT-Hospital-And-Microsurgery-Centre/100063825673137/?paipv=0&eav=AfZJKSQT2yfFrsze7_oEZk8tPTgH0oFgapIeHZ1el2W38IDqjewxNAJ0s2jk33h8ceo"
          target="_blank"
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <FaFacebookF />
        </a>

        {/* <a
          href="https://instagram.com"
          target="_blank"
          className="bg-pink-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <FaInstagram />
        </a> */}

        <a
          href="https://www.youtube.com/@vijayenthospital"
          target="_blank"
          className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition"
        >
          <FaYoutube />
        </a>

      </div>

      {/* 🔥 SCROLL TO TOP BUTTON */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition z-50"
        >
          ↑
        </button>
      )}

    </div>
  );
}