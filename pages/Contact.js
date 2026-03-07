import React, { useState } from "react";

function ContactPage() {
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
    console.log("Contact form submitted:", formData);
    alert("Thank you for your message! We will get back to you within 48 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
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
          Get In Touch
        </h1>
        <p style={{ fontSize: "1.3rem", maxWidth: "700px", margin: "0 auto" }}>
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </section>

      {/* Contact Content */}
      <section style={{ padding: "80px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
            }}
          >
            {/* Contact Information */}
            <div>
              <h2 style={{ fontSize: "2rem", color: "#2d5016", marginBottom: "40px" }}>
                Contact Information
              </h2>

              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.2rem" }}>
                  📧 Email
                </h3>
                <a
                  href="mailto:rihlahinitiativfoundation@gmail.com"
                  style={{
                    color: "#6fa876",
                    textDecoration: "none",
                    fontSize: "1.1rem",
                    fontWeight: "500",
                  }}
                >
                  hello@charityhub.org
                </a>
              </div>

              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.2rem" }}>
                  📞 Phone
                </h3>
                <a
                  href="tel:+1234567890"
                  style={{
                    color: "#6fa876",
                    textDecoration: "none",
                    fontSize: "1.1rem",
                    fontWeight: "500",
                  }}
                >
                  +1 (234) 567-890
                </a>
              </div>

              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.2rem" }}>
                  🏢 Address
                </h3>
                <p style={{ color: "#4a7c3d", fontSize: "1.1rem" }}>
                  Chai Rd, Pangani
                  <br />
                  Nairobi, Kenya
                  <br />
                    00100
                </p>
              </div>

              <div style={{ marginBottom: "40px" }}>
                <h3 style={{ color: "#2d5016", marginBottom: "10px", fontSize: "1.2rem" }}>
                  ⏰ Hours
                </h3>
                <p style={{ color: "#4a7c3d", fontSize: "1.1rem" }}>
                  Monday - Friday: 9:00 AM - 6:00 PM
                  <br />
                  Saturday: 10:00 AM - 4:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>

              {/* Social Media */}
              <div>
                <h3 style={{ color: "#2d5016", marginBottom: "15px", fontSize: "1.2rem" }}>
                  Follow Us
                </h3>
                <div style={{ display: "flex", gap: "15px" }}>
                  {["facebook", "twitter", "instagram", "linkedin"].map((social) => (
                    <a
                      key={social}
                      href={`https://${social}.com/charityhub`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "45px",
                        height: "45px",
                        backgroundColor: "#6fa876",
                        color: "white",
                        borderRadius: "50%",
                        textDecoration: "none",
                        fontSize: "1.2rem",
                        transition: "background-color 0.3s",
                      }}
                      onMouseEnter={(e) => {
                        const element = e.currentTarget as HTMLAnchorElement;
                        element.style.backgroundColor = "#8bc34a";
                      }}
                      onMouseLeave={(e) => {
                        const element = e.currentTarget as HTMLAnchorElement;
                        element.style.backgroundColor = "#6fa876";
                      }}
                    >
                      {social[0].toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: "2rem", color: "#2d5016", marginBottom: "40px" }}>
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "20px" }}>
                  <label
                    htmlFor="name"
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
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #6fa876",
                      borderRadius: "5px",
                      fontSize: "1rem",
                      backgroundColor: "#f5f5dc",
                      color: "#2d5016",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label
                    htmlFor="email"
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
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #6fa876",
                      borderRadius: "5px",
                      fontSize: "1rem",
                      backgroundColor: "#f5f5dc",
                      color: "#2d5016",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label
                    htmlFor="subject"
                    style={{
                      display: "block",
                      fontSize: "1rem",
                      color: "#2d5016",
                      fontWeight: "500",
                      marginBottom: "8px",
                    }}
                  >
                    Subject *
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
                      border: "2px solid #6fa876",
                      borderRadius: "5px",
                      fontSize: "1rem",
                      backgroundColor: "#f5f5dc",
                      color: "#2d5016",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label
                    htmlFor="message"
                    style={{
                      display: "block",
                      fontSize: "1rem",
                      color: "#2d5016",
                      fontWeight: "500",
                      marginBottom: "8px",
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #6fa876",
                      borderRadius: "5px",
                      fontSize: "1rem",
                      backgroundColor: "#f5f5dc",
                      color: "#2d5016",
                      fontFamily: "inherit",
                      resize: "vertical",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "12px",
                    backgroundColor: "#6fa876",
                    color: "#f5f5dc",
                    border: "none",
                    borderRadius: "5px",
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "background-color 0.3s",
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
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: "80px 20px", backgroundColor: "#f5f5dc" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2.5rem", color: "#2d5016", marginBottom: "60px", textAlign: "center" }}>
            Frequently Asked Questions
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "20px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                padding: "25px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
              }}
            >
              <h3 style={{ color: "#2d5016", marginBottom: "10px" }}>
                Are my donations tax-deductible?
              </h3>
              <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                Yes, all donations made through Charity Hub to partner organizations are tax-deductible. 
                We will provide you with a receipt for your records.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "white",
                padding: "25px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
              }}
            >
              <h3 style={{ color: "#2d5016", marginBottom: "10px" }}>
                How are my donations used?
              </h3>
              <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                We ensure 100% transparency. Our organization provides detailed reports on how funds are 
                allocated. You can track the impact of your donation directly.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "white",
                padding: "25px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
              }}
            >
              <h3 style={{ color: "#2d5016", marginBottom: "10px" }}>
                What payment methods do you accept?
              </h3>
              <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                We accept digital payment options including 
                PayPal. Your information is secured with 256-bit SSL encryption.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "white",
                padding: "25px",
                borderRadius: "8px",
                border: "2px solid #6fa876",
              }}
            >
              <h3 style={{ color: "#2d5016", marginBottom: "10px" }}>
                Can I set up recurring donations?
              </h3>
              <p style={{ color: "#4a7c3d", lineHeight: "1.6" }}>
                Absolutely! You can set up monthly, quarterly, or annual recurring donations. 
                You have full control to modify or cancel at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;