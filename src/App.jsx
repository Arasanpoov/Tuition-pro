import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CustomNavbar from "./components/CustomNavbar";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import FAQ from "./pages/FAQ";
import Subjects from "./pages/Subjects";
import Courses from "./pages/Courses";
import BecomeTeacher from "./pages/BecomeTeacher";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <CustomNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/become-teacher" element={<BecomeTeacher />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
