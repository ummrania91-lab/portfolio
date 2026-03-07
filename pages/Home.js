import React, { useState } from "react";
import organizations from "../data/organizations";

function ImpactPage() {
  const org = organizations.rihlah_initiative_foundation;
  const [activeTab, setActiveTab] = useState("stories"); // Removed TypeScript annotation

  return (
    <div style={{ backgroundColor: "#f5f5dc", minHeight: "100vh" }}>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #2d5016 0%, #4a7c3d 100%)",
          color: "#f5f5dc",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "20px", color: "#d4af37" }}>
          Our Impact
        </h1>
        <p style={{ fontSize: "1.3rem", maxWidth: "700px", margin: "0 auto" }}>
          Transforming Lives, One Journey at a Time
        </p>
      </section>

      {/* Key Impact Stats */}
      <section style={{ padding: "80px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "60px",
              color: "#2d5016",
              textAlign: "center",
            }}
          >
            By The Numbers
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "40px",
              marginBottom: "60px",
            }}
          >
            <div
              style={{
                backgroundColor: "#f5f5dc",
                padding: "40px 20px",
                borderRadius: "8px",
                textAlign: "center",
                border: "3px solid #6fa876",
                boxShadow: "0 4px 8px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{ fontSize: "3rem", color: "#2d5016", marginBottom: "10px" }}
              >
                {org.impactStats.studentsServed.toLocaleString()}+
              </h3>
              <p style={{ color: "#4a7c3d", fontSize: "1.1rem", fontWeight: "500" }}>
                Students Impacted
              </p>
              <p style={{ color: "#6fa876", fontSize: "0.95rem", marginTop: "10px" }}>
                From diverse backgrounds and communities
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#f5f5dc",
                padding: "40px 20px",
                borderRadius: "8px",
                textAlign: "center",
                border: "3px solid #6fa876",
                boxShadow: "0 4px 8px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{ fontSize: "3rem", color: "#2d5016", marginBottom: "10px" }}
              >
                {org.impactStats.countriesVisited}
              </h3>
              <p style={{ color: "#4a7c3d", fontSize: "1.1rem", fontWeight: "500" }}>
                Countries Reached
              </p>
              <p style={{ color: "#6fa876", fontSize: "0.95rem", marginTop: "10px" }}>
                Building global connections
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#f5f5dc",
                padding: "40px 20px",
                borderRadius: "8px",
                textAlign: "center",
                border: "3px solid #6fa876",
                boxShadow: "0 4px 8px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{ fontSize: "3rem", color: "#2d5016", marginBottom: "10px" }}
              >
                {org.impactStats.communitiesReached}+
              </h3>
              <p style={{ color: "#4a7c3d", fontSize: "1.1rem", fontWeight: "500" }}>
                Communities Engaged
              </p>
              <p style={{ color: "#6fa876", fontSize: "0.95rem", marginTop: "10px" }}>
                Creating sustainable partnerships
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#f5f5dc",
                padding: "40px 20px",
                borderRadius: "8px",
                textAlign: "center",
                border: "3px solid #6fa876",
                boxShadow: "0 4px 8px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{ fontSize: "3rem", color: "#2d5016", marginBottom: "10px" }}
              >
                ${(org.impactStats.fundsDisbursed / 1000).toFixed(0)}K
              </h3>
              <p style={{ color: "#4a7c3d", fontSize: "1.1rem", fontWeight: "500" }}>
                Funds Invested
              </p>
              <p style={{ color: "#6fa876", fontSize: "0.95rem", marginTop: "10px" }}>
                In educational programs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section style={{ padding: "80px 20px", backgroundColor: "#f5f5dc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "60px",
              color: "#2d5016",
              textAlign: "center",
            }}
          >
            Areas of Impact
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "40px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
                boxShadow: "0 4px 12px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.5rem",
                  color: "#2d5016",
                  marginBottom: "15px",
                }}
              >
                🎓 Educational Exchange
              </h3>
              <p
                style={{
                  color: "#4a7c3d",
                  lineHeight: "1.6",
                  marginBottom: "15px",
                }}
              >
                We facilitate mentorship and exchange programs that provide students with
                opportunities to learn from diverse cultures, gain new perspectives, and
                develop skills that enhance their educational and personal growth.
              </p>
              <p style={{ color: "#6fa876", fontWeight: "bold" }}>
                90+ orphans and vulnerable children supported through donations
              </p>
            </div>

            <div
              style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
                boxShadow: "0 4px 12px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.5rem",
                  color: "#2d5016",
                  marginBottom: "15px",
                }}
              >
                🌍 Cultural Understanding
              </h3>
              <p
                style={{
                  color: "#4a7c3d",
                  lineHeight: "1.6",
                  marginBottom: "15px",
                }}
              >
                Through immersive experiences and community engagement, we help participants
                develop deep understanding and respect for diverse cultures, challenging
                stereotypes and building empathy.
              </p>
              <p style={{ color: "#6fa876", fontWeight: "bold" }}>
                25+ communities directly engaged
              </p>
            </div>

            <div
              style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
                boxShadow: "0 4px 12px rgba(45, 80, 22, 0.1)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.5rem",
                  color: "#2d5016",
                  marginBottom: "15px",
                }}
              >
                💼 Skill Development
              </h3>
              <p
                style={{
                  color: "#4a7c3d",
                  lineHeight: "1.6",
                  marginBottom: "15px",
                }}
              >
                Our programs develop critical skills including cross-cultural communication,
                leadership, adaptability, and problem-solving that prepare young people for
                success in a globalized world.
              </p>
              <p style={{ color: "#6fa876", fontWeight: "bold" }}>
                120+ youths trained
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ImpactPage;