import React, { useState } from "react";

function ProjectSection({ org }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      className="project-section"
      style={{ padding: "60px 20px", backgroundColor: "#ffffff" }}
    >
      <div className="project-container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "40px",
            color: "#2d5016",
            textAlign: "center",
          }}
        >
          Our Projects
        </h2>

        {org.projects.length === 0 ? (
          <p style={{ textAlign: "center", color: "#4a7c3d", fontSize: "1.1rem" }}>
            No projects currently listed.
          </p>
        ) : (
          <div
            className="projects-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "30px",
            }}
          >
            {org.projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() =>
                  setSelectedProject(selectedProject === project.id ? null : project.id)
                }
                style={{
                  backgroundColor: "#f5f5dc",
                  borderRadius: "8px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(45, 80, 22, 0.1)",
                  cursor: "pointer",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  border: "2px solid #e8dcc8",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(45, 80, 22, 0.2)";
                  e.currentTarget.style.borderColor = "#6fa876";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(45, 80, 22, 0.1)";
                  e.currentTarget.style.borderColor = "#e8dcc8";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "15px",
                  }}
                >
                  <h3 style={{ fontSize: "1.3rem", color: "#2d5016", margin: 0 }}>
                    {project.name}
                  </h3>
                  <span
                    className={`status-badge status-${project.status}`}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      backgroundColor:
                        project.status === "active"
                          ? "#6fa876"
                          : project.status === "planning"
                          ? "#d4af37"
                          : "#999999",
                      color: project.status === "planning" ? "#2d5016" : "white",
                    }}
                  >
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>

                <p style={{ color: "#4a7c3d", marginBottom: "20px", lineHeight: "1.6" }}>
                  {project.description}
                </p>

                <div className="progress-container" style={{ marginBottom: "15px" }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}
                  >
                    <span style={{ fontSize: "0.9rem", color: "#4a7c3d" }}>Progress</span>
                    <span
                      style={{ fontSize: "0.9rem", fontWeight: "bold", color: "#2d5016" }}
                    >
                      {project.progress}%
                    </span>
                  </div>
                  <div
                    className="progress-bar"
                    style={{
                      width: "100%",
                      height: "10px",
                      backgroundColor: "#e8dcc8",
                      borderRadius: "5px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${project.progress}%`,
                        height: "100%",
                        backgroundColor: "#6fa876",
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                </div>

                <div
                  className="funding-info"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "15px 0",
                    borderTop: "1px solid #e8dcc8",
                  }}
                >
                  <div>
                    <p style={{ fontSize: "0.9rem", color: "#4a7c3d", margin: "5px 0" }}>
                      Raised: <strong>${project.fundsRaised.toLocaleString()}</strong>
                    </p>
                    <p style={{ fontSize: "0.9rem", color: "#4a7c3d", margin: "5px 0" }}>
                      Goal: <strong>${project.fundingGoal.toLocaleString()}</strong>
                    </p>
                  </div>
                  <button
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#6fa876",
                      color: "#f5f5dc",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                      fontWeight: "bold",
                      transition: "background-color 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#8bc34a";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#6fa876";
                    }}
                  >
                    Donate
                  </button>
                </div>

                {selectedProject === project.id && (
                  <div
                    style={{
                      marginTop: "15px",
                      padding: "15px",
                      backgroundColor: "#e8dcc8",
                      borderRadius: "5px",
                      borderLeft: "4px solid #6fa876",
                    }}
                  >
                    <p style={{ color: "#2d5016", marginBottom: "10px" }}>
                      {Math.round((project.fundsRaised / project.fundingGoal) * 100)}% of
                      funding goal reached
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectSection;