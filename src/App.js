import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/footer.js";

import HomePage from "./pages/Home.js";
import AboutPage from "./pages/About.js";
import DonatePage from "./pages/Donate.js";
import ContactPage from "./pages/Contact.js";
import ImpactPage from "./pages/ImpactPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/impact" element={<ImpactPage />} />

            {/* Catch-all route */}
            <Route
              path="*"
              element={
                <div
                  style={{
                    minHeight: "70vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f5f5dc",
                    textAlign: "center"
                  }}
                >
                  <h1 style={{ color: "#2d5016" }}>404 - Page Not Found</h1>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;