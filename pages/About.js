import React from "react";
import { Link } from "react-router-dom";
import organizations from "../data/organizations";

function AboutPage() {
  const org = organizations.rihlah_initiative_foundation;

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
          About {org.name}
        </h1>
        <p style={{ fontSize: "1.3rem", maxWidth: "700px", margin: "0 auto" }}>
          Transforming Lives Through compassionate charity and impactful volunteering experiences.
        </p>
      </section>

      {/* Main Content */}
      <section style={{ padding: "80px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.2rem", color: "#2d5016", marginBottom: "20px" }}>
              Our Story
            </h2>
            <p style={{ fontSize: "1.1rem", color: "#4a7c3d", lineHeight: "1.8" }}>
              Founded in {org.foundedYear}, Rihlah Initiative Foundation emerged from a simple yet powerful 
              belief: that serving humanity is a path to spreading goodness,, faith and transformation.
            </p>
          </div>

          <div style={{ marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.2rem", color: "#2d5016", marginBottom: "20px" }}>
              Our Mission
            </h2>
            <p style={{ fontSize: "1.1rem", color: "#4a7c3d", lineHeight: "1.8" }}>
              {org.mission}
            </p>
          </div>

          <div style={{ marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.2rem", color: "#2d5016", marginBottom: "20px" }}>
              Our Vision
            </h2>
            <p style={{ fontSize: "1.1rem", color: "#4a7c3d", lineHeight: "1.8" }}>
              We envision a community that just doesnot give money but  gives light, knowledge and impact for the sake of Allah .
            </p>
          </div>

          <div style={{ marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.2rem", color: "#2d5016", marginBottom: "20px" }}>
              Our Core Values
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "30px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  🌍 Global Perspective
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We believe in fostering understanding and appreciation of diverse cultures, 
                  traditions, and ways of life across the globe.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  🎓 Transformative Learning
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We provide experiential learning opportunities that challenge assumptions, 
                  build empathy, and inspire personal growth.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  ♿ Accessibility & Equity
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We are committed to making transformative  charity voluteering experiences accessible 
                  to young people from all socioeconomic backgrounds.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  🤝 Community Engagement
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We partner with local communities to ensure our initiatives create 
                  mutual benefit and sustainable development.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  🌱 Sustainability
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We promote quality education for our bee=neficiaries and minimise illetracy.
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.3rem" }}>
                  📊 Transparency & Impact
                </h3>
                <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                  We measure and share the impact of our programs, demonstrating 
                  accountability to our donors and communities.
                </p>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.2rem", color: "#2d5016", marginBottom: "20px" }}>
              Why Support Rihlah?
            </h2>
            <ul
              style={{
                color: "#4a7c3d",
                fontSize: "1.1rem",
                lineHeight: "2",
                listStyleType: "none",
                padding: 0,
              }}
            >
              <li style={{ marginBottom: "15px" }}>
                ✓ Direct impact on young lives through transformative experiences
              </li>
              <li style={{ marginBottom: "15px" }}>
                ✓ Community-based approach ensuring sustainable development
              </li>
              <li style={{ marginBottom: "15px" }}>
                ✓ Transparent allocation of funds with detailed impact reports
              </li>
              <li style={{ marginBottom: "15px" }}>
                ✓ Dedicated team of education and travel professionals
              </li>
              <li style={{ marginBottom: "15px" }}>
                ✓ Long-term relationships with communities we serve
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        style={{
          background: "linear-gradient(135deg, #2d5016 0%, #4a7c3d 100%)",
          color: "#f5f5dc",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px", color: "#d4af37" }}>
          Ready to Make a Difference?
        </h2>
        <p style={{ fontSize: "1.2rem", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
          Your support helps us continue our mission of Helping the vulnerable members and sponsering their education.
        </p>
        <Link
          to="/donate"
          style={{
            padding: "15px 50px",
            backgroundColor: "#6fa876",
            color: "#f5f5dc",
            textDecoration: "none",
            borderRadius: "5px",
            fontSize: "1.1rem",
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
          Support Our Mission
        </Link>
      </section>
    </div>
  );
}

export default AboutPage;