import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/footer.js";

import HomePage from "./pages/Home.js";
import AboutPage from "./pages/About.js";
import DonatePage from "./pages/Donate.js";
import ContactPage from "./pages/Contact.js";
import ImpactPage from "./pages/ImpactPage.jsx";

function App() {
  return (
    <HashRouter>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}

export default App;