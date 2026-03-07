import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Import all pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import DonatePage from "./pages/DonatePage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} /> 
        
        {/* Action Pages */}
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 Fallback */}
        <Route 
          path="*" 
          element={
            <div style={{ 
              minHeight: "100vh", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              backgroundColor: "#f5f5dc"
            }}>
              <div style={{ textAlign: "center" }}>
                <h1 style={{ color: "#2d5016", fontSize: "3rem", marginBottom: "20px" }}>
                  404 - Page Not Found
                </h1>
                <p style={{ color: "#4a7c3d", fontSize: "1.2rem", marginBottom: "30px" }}>
                  Oops! The page you're looking for doesn't exist.
                </p>
                <a 
                  href="/" 
                  style={{
                    padding: "12px 30px",
                    backgroundColor: "#6fa876",
                    color: "#f5f5dc",
                    textDecoration: "none",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    transition: "all 0.3s",
                    display: "inline-block",
                    border: "2px solid #6fa876",
                  }}
                  onMouseEnter={(e) => {
                    const element = e.currentTarget as HTMLAnchorElement;
                    element.style.backgroundColor = "#8bc34a";
                    element.style.borderColor = "#8bc34a";
                  }}
                  onMouseLeave={(e) => {
                    const element = e.currentTarget as HTMLAnchorElement;
                    element.style.backgroundColor = "#6fa876";
                    element.style.borderColor = "#6fa876";
                  }}
                >
                  Go Home
                </a>
              </div>
            </div>
          }
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;