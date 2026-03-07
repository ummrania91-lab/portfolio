import React, { useState } from "react";
import organizations from "../data/organizations";

function DonatePage() {
  const [selectedOrg, setSelectedOrg] = useState<string>("");
  const [amount, setAmount] = useState<number>(25);
  const [donorInfo, setDonorInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const activeOrgs = Object.values(organizations).filter((org) => org.isActive);

  const handleDonorInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDonorInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedOrg) {
      alert("Please select an organization");
      return;
    }
    console.log("Donation submitted:", {
      organization: selectedOrg,
      amount,
      donor: donorInfo,
    });
    alert(`Thank you for your donation of $${amount} to ${organizations[selectedOrg as keyof typeof organizations]?.name}!`);
    setSelectedOrg("");
    setAmount(25);
    setDonorInfo({ fullName: "", email: "", phone: "" });
  };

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
          Make Your Donation
        </h1>
        <p style={{ fontSize: "1.3rem", maxWidth: "700px", margin: "0 auto" }}>
          Your generosity creates lasting impact. Every donation matters.
        </p>
      </section>

      {/* Donation Form */}
      <section style={{ padding: "80px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <form onSubmit={handleSubmit}>
            {/* Organization Selection */}
            <div style={{ marginBottom: "40px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "1.1rem",
                  color: "#2d5016",
                  fontWeight: "bold",
                  marginBottom: "15px",
                }}
              >
                Select Organization *
              </label>
              <select
                value={selectedOrg}
                onChange={(e) => setSelectedOrg(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #6fa876",
                  borderRadius: "5px",
                  fontSize: "1rem",
                  backgroundColor: "#f5f5dc",
                  color: "#2d5016",
                  cursor: "pointer",
                }}
              >
                <option value="">-- Choose an organization --</option>
                {activeOrgs.map((org) => (
                  <option key={org.id} value={org.id}>
                    {org.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Organization Details */}
            {selectedOrg && organizations[selectedOrg as keyof typeof organizations] && (
              <div
                style={{
                  backgroundColor: "#f5f5dc",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "2px solid #6fa876",
                  marginBottom: "40px",
                }}
              >
                <h3 style={{ color: "#2d5016", marginBottom: "10px" }}>
                  {organizations[selectedOrg as keyof typeof organizations]?.name}
                </h3>
                <p style={{ color: "#4a7c3d", marginBottom: "10px" }}>
                  {organizations[selectedOrg as keyof typeof organizations]?.mission}
                </p>
              </div>
            )}

            {/* Amount Selection */}
            <div style={{ marginBottom: "40px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "1.1rem",
                  color: "#2d5016",
                  fontWeight: "bold",
                  marginBottom: "15px",
                }}
              >
                Donation Amount: ${amount}
              </label>

              {/* Quick Amount Buttons */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                {[10, 25, 50, 100, 250, 500].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    style={{
                      padding: "10px",
                      backgroundColor: amount === preset ? "#6fa876" : "#e8dcc8",
                      color: amount === preset ? "#f5f5dc" : "#2d5016",
                      border: `2px solid ${amount === preset ? "#6fa876" : "#6fa876"}`,
                      borderRadius: "5px",
                      fontSize: "1rem",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      const element = e.currentTarget as HTMLButtonElement;
                      if (amount !== preset) {
                        element.style.backgroundColor = "#6fa876";
                        element.style.color = "#f5f5dc";
                      }
                    }}
                    onMouseLeave={(e) => {
                      const element = e.currentTarget as HTMLButtonElement;
                      if (amount !== preset) {
                        element.style.backgroundColor = "#e8dcc8";
                        element.style.color = "#2d5016";
                      }
                    }}
                  >
                    ${preset}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                min="1"
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #6fa876",
                  borderRadius: "5px",
                  fontSize: "1rem",
                  backgroundColor: "#f5f5dc",
                  color: "#2d5016",
                }}
                placeholder="Enter custom amount"
              />
            </div>

            {/* Donor Information */}
            <fieldset style={{ border: "2px solid #6fa876", borderRadius: "8px", padding: "20px", marginBottom: "40px" }}>
              <legend style={{ color: "#2d5016", fontWeight: "bold", fontSize: "1.1rem" }}>
                Donor Information
              </legend>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "1rem",
                    color: "#2d5016",
                    fontWeight: "500",
                    marginBottom: "8px",
                  }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={donorInfo.fullName}
                  onChange={handleDonorInfoChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #6fa876",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    backgroundColor: "#ffffff",
                    color: "#2d5016",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "1rem",
                    color: "#2d5016",
                    fontWeight: "500",
                    marginBottom: "8px",
                  }}
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={donorInfo.email}
                  onChange={handleDonorInfoChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #6fa876",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    backgroundColor: "#ffffff",
                    color: "#2d5016",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "1rem",
                    color: "#2d5016",
                    fontWeight: "500",
                    marginBottom: "8px",
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={donorInfo.phone}
                  onChange={handleDonorInfoChange}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #6fa876",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    backgroundColor: "#ffffff",
                    color: "#2d5016",
                  }}
                />
              </div>
            </fieldset>

            {/* Donation Summary */}
            {selectedOrg && (
              <div
                style={{
                  backgroundColor: "#e8dcc8",
                  padding: "25px",
                  borderRadius: "8px",
                  border: "3px solid #6fa876",
                  marginBottom: "40px",
                  textAlign: "center",
                }}
              >
                <p style={{ color: "#4a7c3d", fontSize: "1rem", marginBottom: "10px" }}>
                  Total Donation
                </p>
                <h2 style={{ color: "#2d5016", fontSize: "2.5rem", margin: "0" }}>
                  ${amount.toFixed(2)}
                </h2>
                <p style={{ color: "#4a7c3d", fontSize: "0.95rem", marginTop: "10px" }}>
                  to {organizations[selectedOrg as keyof typeof organizations]?.name}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "15px",
                backgroundColor: "#6fa876",
                color: "#f5f5dc",
                border: "none",
                borderRadius: "5px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const element = e.currentTarget as HTMLButtonElement;
                element.style.backgroundColor = "#8bc34a";
              }}
              onMouseLeave={(e) => {
                const element = e.currentTarget as HTMLButtonElement;
                element.style.backgroundColor = "#6fa876";
              }}
            >
              💝 Complete Donation
            </button>
          </form>

          {/* Info Section */}
          <div style={{ marginTop: "60px", textAlign: "center" }}>
            <h3 style={{ color: "#2d5016", marginBottom: "20px" }}>
              Your donation is secure and tax-deductible
            </h3>
            <p style={{ color: "#4a7c3d", marginBottom: "10px" }}>
              ✓ 256-bit SSL encryption
            </p>
            <p style={{ color: "#4a7c3d", marginBottom: "10px" }}>
              ✓ Certified charitable organization
            </p>
            <p style={{ color: "#4a7c3d" }}>
              ✓ Transparent fund allocation
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DonatePage;