import React from "react";

function HeroSection({ org }) {
  return (
    <section className="hero-section">
      <div
        className="hero-background"
        style={{
          backgroundImage: `url(${org.heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "500px",
          position: "relative",
        }}
      >
        <div
          className="hero-overlay"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(45, 80, 22, 0.6)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#f5f5dc",
            textAlign: "center",
            padding: "20px",
          }}
        >
          <h1
            style={{ fontSize: "3rem", marginBottom: "20px", color: "#d4af37" }}
          >
            {org.name}
          </h1>
          <p style={{ fontSize: "1.5rem", maxWidth: "600px", color: "#f5f5dc" }}>
            {org.mission}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;