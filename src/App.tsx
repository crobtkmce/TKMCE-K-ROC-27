import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Schedule from "./pages/Schedule";
import Sponsors from "./pages/Sponsors";
import Contact from "./pages/Contact";
import Register from "./pages/Register";

// New detailed pages
import Hireathon from "./pages/Hireathon";
import Robotics from "./pages/Robotics";
import ProjectExpo from "./pages/ProjectExpo";
import Workshops from "./pages/Workshops";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />

          {/* Detailed event pages */}
          <Route path="/hireathon" element={<Hireathon />} />
          <Route path="/robotics" element={<Robotics />} />
          <Route path="/project-expo" element={<ProjectExpo />} />
          <Route path="/workshops" element={<Workshops />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;