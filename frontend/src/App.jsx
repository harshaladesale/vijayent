import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Patients from "./pages/Patients";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import NasalEndoscopy from "./pages/services/NasalEndoscopy";
import Laryngoscopy from "./pages/services/Laryngoscopy";
import NoseSurgery from "./pages/services/NoseSurgery";
import HearingAid from "./pages/services/HearingAid";
import Microscopic from "./pages/services/Microscopic";
import Thyroid from "./pages/services/Thyroid";
import Anesthesia from "./pages/services/Anesthesia";
import Icons from "./components/FloatingIcons";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Icons />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/nasal-endoscopy" element={<NasalEndoscopy />} />
        <Route path="/services/laryngoscopy" element={<Laryngoscopy />} />
        <Route path="/services/microscopic" element={<Microscopic />} />
        <Route path="/services/nose-surgery" element={<NoseSurgery />} />
        <Route path="/services/hearing-aid" element={<HearingAid />} />
        <Route path="/services/thyroid" element={<Thyroid />} />
        <Route path="/services/anesthesia" element={<Anesthesia />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
export default App;
