import React from "react";

function ImpactPage() {
  const impactStats = {};

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5dc",
        textAlign: "center",
        padding: "40px"
      }}
    >
      <h1 style={{ color: "#2d5016" }}>Our Impact</h1>

      <p style={{ maxWidth: "600px", marginTop: "20px" }}>
        Impact statistics are currently unavailable. Please check back later.
      </p>

      <div style={{ marginTop: "30px" }}>
        <h3>Total Impact: {impactStats?.total || 0}</h3>
        <h3>Projects Completed: {impactStats?.projects || 0}</h3>
        <h3>Lives Transformed: {impactStats?.lives || 0}</h3>
      </div>
    </div>
  );
}

export default ImpactPage;