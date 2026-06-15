import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Navigation } from "swiper/modules";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Service from "../pages/service";
import Vision from "../pages/visionmission";

// 🔥 IMPORT IMAGES
import doc1 from "../assets/doctor.png";
import clinic from "../assets/clinic.png";


export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* 🔥 HERO SECTION */}
      <section className="grid md:grid-cols-2 items-center px-6 md:px-16 pt-8 pb-20 gap-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-teal-600 font-semibold uppercase tracking-widest">
            Vijay Jadhav’s Hospital
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
            Best ENT Hospital in Virar
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Vijay Jadhav ENT Hospital is a symbol of quality ENT care in Virar.
            We focus on hearing, breathing and communication.
          </p>

          <button className="mt-8 bg-teal-500 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition">
            Book Appointment
          </button>
        </motion.div>

        {/* RIGHT IMAGE SLIDER */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <Swiper modules={[Autoplay]} autoplay={{ delay: 2500 }} loop>
            {[doc1].map((img, i) => (
              <SwiperSlide key={i}>
                <img src={img} className="rounded-xl shadow-lg" />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* FLOATING STATS */}
          <div className="bg-white shadow-xl rounded-xl flex gap-10 px-6 py-4 mt-6 w-fit">
            <div>
              <h2 className="text-5xl font-bold text-teal-600">30+</h2>
              <p className="text-xl">Years Experience</p>
            </div>

            <div>
              <h2 className="text-5xl font-bold text-teal-600">400,000+</h2>
              <p className="text-xl">Patients Treated</p>
            </div>
          </div>
        </motion.div>
      </section>
      {/* 🔥 ABOUT SECTION */}
      <section className="grid md:grid-cols-2 gap-10 px-6 md:px-16 py-16 bg-white items-center">
        <motion.img
          src={clinic}
          className="rounded-xl shadow"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold">About us</h2>

          <p className="mt-4 text-gray-600">
            Dr. Vijay Jadhav is an ENT specialist and the proud owner of his own hospital in the suburb of Virar in Mumbai.
          </p>

          <ul className="mt-6 space-y-2">
            <li>✔ Patient-centric care</li>
            <li>✔ Education and empowerment</li>
            <li>✔ Excellence in medical expertise</li>
            <li>✔ Ethical and transparent practices</li>
            <li>✔ Advanced technology and innovation</li>
          </ul>
        </motion.div>
      </section>
      <Service />
      <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-20 px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What Our Patients Say
        </h2>

        {/* 🔹 ARROWS */}
        <div className="flex justify-end gap-4 mb-6">
          <button className="prev-btn bg-white shadow p-3 rounded-full hover:bg-teal-500 hover:text-white transition">
            <FaArrowLeft />
          </button>

          <button className="next-btn bg-white shadow p-3 rounded-full hover:bg-teal-500 hover:text-white transition">
            <FaArrowRight />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          loop={true}
          slidesPerView={1} // 🔥 IMPORTANT FIX
          spaceBetween={20}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {[
            "There was a big bug that entered my left ear &amp; it had penetrated deep inside my ear hole. Dr. Vijay Jadhav used his microscope and a few other efficient tools &amp; managed to remove the big insect with ease. There was no need of any cuts, no blood &amp; no effect to my ear drums either. Thank you doc for your quick treatment 😊👍 ",
            "My mom in law Ratnavalidevi came all d way from Bihar, we called her because of our trust in Dr Vijay Jadhav for her bilateral ear drum hole. Sir did a wonderful job of putting new ear drums on both ears at single sitting.Today after 25 days her both ear drums r fine. We r going back to Bihar with great satisfaction. Will recommend to all. Thanks a lot, God bless you. ",
            "Thank you so much Dr..... Fir your kind and thoughtful concern and treatment in regards to my daughter related to removing a stone from her nose which could have been dangerous, thanku for providing excellent medical and physical care, I am most grateful for your kindness. ",
            "My ear operation is successful. I couldn't hear before operation but now my hearing is wonderful. Dr Vijay Jadhav is wonderful doctor. Thank you, Sir. ",
            "Cubilia porttitor mi neque magnis volutpat adipiscing euismod tempor. Ex scelerisque My 2 years son had mistakenly put half almond piece inside the nose which had gone deep inside. Dr Vijay Jadhav after a tremendous efforts of 3 hours managed to remove the half almond successfully with no cuts or wounds. My million thanks to the doctor for his efforts and quick treatment. 🙏🙏 duis blandit viverra purus per nisi sem letius. Eros hendrerit eleifend ipsum metus magnis dictumst ornare imperdiet tempor.",
          ].map((text, i) => (
            <SwiperSlide key={i} className="h-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition h-full">
                <div className="text-yellow-400 mb-4">⭐⭐⭐⭐⭐</div>

                <p className="text-gray-600 italic">“{text}”</p>

                <div className="mt-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-500 text-white flex items-center justify-center rounded-full font-bold">
                    P
                  </div>

                  <div>
                    <h4 className="font-semibold">Patient</h4>
                    <p className="text-sm text-gray-500">Verified</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

     <Vision/>
      
    </div>
  );
}
