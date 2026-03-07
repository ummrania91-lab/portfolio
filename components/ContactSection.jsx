import React, { useState } from "react";

interface SocialMedia {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
}

interface Location {
  city: string;
  country: string;
}

interface Organization {
  name: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  socialMedia: SocialMedia;
  location: Location;
}

function ContactSection({ org }: { org: Organization }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here (e.g., send email via API)
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-section" style={{ padding: "60px 20px", backgroundColor: "#f9f9f9" }}>
      <div className="contact-container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px", color: "#333", textAlign: "center" }}>
          Get In Touch
        </h2>

        <div className="contact-content" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}>
          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-item" style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>📧 Email</h3>
              <a
                href={`mailto:${org.contactEmail}`}
                style={{ color: "#007bff", textDecoration: "none", fontSize: "1.1rem" }}
              >
                {org.contactEmail}
              </a>
            </div>

            <div className="info-item" style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>📞 Phone</h3>
              <a
                href={`tel:${org.contactPhone}`}
                style={{ color: "#007bff", textDecoration: "none", fontSize: "1.1rem" }}
              >
                {org.contactPhone}
              </a>
            </div>

            <div className="info-item" style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>🌐 Website</h3>
              <a
                href={org.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#007bff", textDecoration: "none", fontSize: "1.1rem" }}
              >
                {org.website}
              </a>
            </div>

            <div className="info-item" style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>📍 Location</h3>
              <p style={{ color: "#666", fontSize: "1.1rem" }}>
                {org.location.city}, {org.location.country}
              </p>
            </div>

            {/* Social Media Links */}
            <div className="social-media" style={{ marginTop: "40px" }}>
              <h3 style={{ color: "#333", marginBottom: "15px" }}>Follow Us</h3>
              <div style={{ display: "flex", gap: "15px" }}>
                {org.socialMedia.facebook && (
                  <a
                    href={org.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#3b5998",
                      color: "white",
                      borderRadius: "50%",
                      textDecoration: "none",
                    }}
                    title="Facebook"
                  >
                    f
                  </a>
                )}
                {org.socialMedia.twitter && (
                  <a
                    href={org.socialMedia.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#1da1f2",
                      color: "white",
                      borderRadius: "50%",
                      textDecoration: "none",
                    }}
                    title="Twitter"
                  >
                    𝕏
                  </a>
                )}
                {org.socialMedia.instagram && (
                  <a
                    href={org.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "40px",
                      height: "40px",
                      background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                      color: "white",
                      borderRadius: "50%",
                      textDecoration: "none",
                    }}
                    title="Instagram"
                  >
                    📷
                  </a>
                )}
                {org.socialMedia.linkedin && (
                  <a
                    href={org.socialMedia.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#0077b5",
                      color: "white",
                      borderRadius: "50%",
                      textDecoration: "none",
                    }}
                    title="LinkedIn"
                  >
                    in
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="name"
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "#333",
                    fontWeight: "500",
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="email"
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "#333",
                    fontWeight: "500",
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="subject"
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "#333",
                    fontWeight: "500",
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  htmlFor="message"
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "#333",
                    fontWeight: "500",
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) => {
                  const element = e.currentTarget as HTMLButtonElement;
                  element.style.backgroundColor = "#0056b3";
                }}
                onMouseLeave={(e) => {
                  const element = e.currentTarget as HTMLButtonElement;
                  element.style.backgroundColor = "#007bff";
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;