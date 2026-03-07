// src/pages/ImpactPage.jsx
import React from "react";

function ImpactPage() {
  const impactStats = {
    studentsServed: 120,
    countriesVisited: 5,
    communitiesReached: 25,
    fundsDisbursed: 50000
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5dc" }}>
      <h1 style={{ textAlign: "center", color: "#2d5016", paddingTop: "40px" }}>Our Impact</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
        gap: "30px",
        maxWidth: "1000px",
        margin: "50px auto"
      }}>
        <StatCard title="Students Impacted" value={impactStats.studentsServed} />
        <StatCard title="Countries Reached" value={impactStats.countriesVisited} />
        <StatCard title="Communities Engaged" value={impactStats.communitiesReached} />
        <StatCard title="Funds Invested" value={`$${impactStats.fundsDisbursed}`} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={{
      padding: "30px",
      backgroundColor: "#ffffff",
      borderRadius: "12px",
      border: "2px solid #6fa876",
      textAlign: "center"
    }}>
      <h2 style={{ color: "#2d5016" }}>{value}</h2>
      <p style={{ color: "#4a7c3d" }}>{title}</p>
    </div>
  );
}

export default ImpactPage;