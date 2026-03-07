import React from "react";

function MissionSection({ org }) {
  return (
    <section
      className="mission-section"
      style={{ padding: "60px 20px", backgroundColor: "#f5f5dc" }}
    >
      <div
        className="mission-container"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div className="mission-content">
          <h2
            style={{ fontSize: "2.5rem", marginBottom: "20px", color: "#2d5016" }}
          >
            Our Mission
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "#4a7c3d",
              marginBottom: "30px",
            }}
          >
            {org.description}
          </p>

          {org.impactStats && (
            <div
              className="impact-stats"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "30px",
                marginTop: "40px",
              }}
            >
              {Object.entries(org.impactStats).map(([key, value]) => (
                <div
                  key={key}
                  className="stat-card"
                  style={{
                    backgroundColor: "#e8dcc8",
                    padding: "20px",
                    borderRadius: "8px",
                    textAlign: "center",
                    border: "3px solid #6fa876",
                    boxShadow: "0 4px 8px rgba(45, 80, 22, 0.1)",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "2rem",
                      color: "#2d5016",
                      marginBottom: "10px",
                    }}
                  >
                    {value.toLocaleString()}
                  </h3>
                  <p
                    style={{
                      color: "#4a7c3d",
                      textTransform: "capitalize",
                      fontWeight: "500",
                    }}
                  >
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MissionSection;