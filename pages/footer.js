import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://instagram.com/rihlahinitiative_ke",
      icon: "📷",
    },
  ];

  const navigationLinks = [
    { label: "🏠 Home", to: "/" },
    { label: "ℹ️ About Us", to: "/about" },
    { label: "✉️ Contact", to: "/contact" },
  ];

  const getInvolvedLinks = [
    { label: "💝 Donate", to: "/donate" },
    { label: "🙌 Volunteer", to: "/volunteer" },
    { label: "🤝 Partnership", href: "#partnership" },
    { label: "📧 Newsletter", href: "#subscribe" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Cookie Policy", href: "#cookies" },
  ];

  const resourceLinks = [
    { label: "FAQ", href: "#faq" },
    { label: "Blog", href: "#blog" },
    { label: "Annual Report", href: "#impact-report" },
  ];

  const supportLinks = [
    { label: "Help Center", to: "/contact" },
    { label: "Email Support", href: "mailto:rihlahinitiativefoundation@gmail.com", isExternal: true },
    { label: "Send Feedback", href: "#feedback" },
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    e.currentTarget.reset();
  };

  const handleSocialHover = (e, isEntering) => {
    if (isEntering) {
      e.currentTarget.style.backgroundColor = "#8bc34a";
      e.currentTarget.style.borderColor = "#8bc34a";
      e.currentTarget.style.transform = "scale(1.1)";
    } else {
      e.currentTarget.style.backgroundColor = "#6fa876";
      e.currentTarget.style.borderColor = "#6fa876";
      e.currentTarget.style.transform = "scale(1)";
    }
  };

  const handleLinkHover = (e, isEntering) => {
    e.currentTarget.style.color = isEntering ? "#d4af37" : "#e8dcc8";
  };

  const renderLink = (link, index) => {
    if (link.to && !link.isExternal) {
      return (
        <li key={index} style={{ marginBottom: "12px" }}>
          <Link
            to={link.to}
            style={{
              color: "#e8dcc8",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) => handleLinkHover(e, true)}
            onMouseLeave={(e) => handleLinkHover(e, false)}
          >
            {link.label}
          </Link>
        </li>
      );
    }

    return (
      <li key={index} style={{ marginBottom: "12px" }}>
        <a
          href={link.href || "#"}
          target={link.isExternal ? "_blank" : undefined}
          rel={link.isExternal ? "noopener noreferrer" : undefined}
          style={{
            color: "#e8dcc8",
            textDecoration: "none",
            transition: "color 0.3s",
          }}
          onMouseEnter={(e) => handleLinkHover(e, true)}
          onMouseLeave={(e) => handleLinkHover(e, false)}
        >
          {link.label}
        </a>
      </li>
    );
  };

  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #2d5016 0%, #4a7c3d 100%)",
        color: "#f5f5dc",
        padding: "60px 20px 20px",
        marginTop: "80px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", marginBottom: "50px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "40px",
          }}
        >
          {/* About Section */}
          <div>
            <Link
              to="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#f5f5dc",
                textDecoration: "none",
                fontSize: "1.5rem",
                fontWeight: "bold",
                marginBottom: "20px",
              }}
            >
              <span style={{ fontSize: "2rem" }}>✈️</span>
              Rihlah Initiative
            </Link>
            <p style={{ color: "#e8dcc8", lineHeight: "1.8", marginBottom: "15px" }}>
              Empowering communities through providing for basic nessecities and educational support.
            </p>
            <p style={{ color: "#d4af37", fontSize: "0.95rem", fontWeight: "500" }}>
              Founded in 2018
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "20px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Navigation
            </h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {navigationLinks.map((link, index) => renderLink(link, index))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "20px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Get Involved
            </h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {getInvolvedLinks.map((link, index) => renderLink(link, index))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4
              style={{
                fontSize: "1.1rem",
                marginBottom: "20px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Contact & Follow
            </h4>

            {/* Contact Info */}
            <div style={{ marginBottom: "25px" }}>
              <p style={{ color: "#e8dcc8", marginBottom: "10px", fontSize: "0.95rem" }}>
                <strong>📧 Email:</strong>
              </p>
              <a
                href="mailto:rihlahinitiativefoundation@gmail.com"
                style={{
                  color: "#d4af37",
                  textDecoration: "none",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => handleLinkHover(e, true)}
                onMouseLeave={(e) => handleLinkHover(e, false)}
              >
                info@rihlahinitiative.org
              </a>

              <p style={{ color: "#e8dcc8", marginBottom: "10px", marginTop: "15px", fontSize: "0.95rem" }}>
                <strong>📞 Phone:</strong>
              </p>
              <a
                href="tel:+254713630552"
                style={{
                  color: "#d4af37",
                  textDecoration: "none",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => handleLinkHover(e, true)}
                onMouseLeave={(e) => handleLinkHover(e, false)}
              >
                +254713630552
              </a>
            </div>

            {/* Social Media Links */}
            <h5 style={{ fontSize: "0.95rem", marginBottom: "12px", color: "#e8dcc8" }}>
              Follow Us
            </h5>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    backgroundColor: "#6fa876",
                    color: "#f5f5dc",
                    borderRadius: "50%",
                    textDecoration: "none",
                    transition: "all 0.3s",
                    fontSize: "0.9rem",
                    fontWeight: "bold",
                    border: "2px solid #6fa876",
                  }}
                  onMouseEnter={(e) => handleSocialHover(e, true)}
                  onMouseLeave={(e) => handleSocialHover(e, false)}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div
        style={{
          backgroundColor: "rgba(245, 245, 220, 0.1)",
          padding: "40px 20px",
          borderRadius: "8px",
          marginBottom: "50px",
          maxWidth: "1200px",
          margin: "0 auto 50px",
          textAlign: "center",
        }}
      >
        <h3 style={{ fontSize: "1.3rem", marginBottom: "15px", color: "#d4af37" }}>
          Stay Updated
        </h3>
        <p style={{ color: "#e8dcc8", marginBottom: "20px" }}>
          Subscribe to our newsletter for program updates, impact stories, and volunteer opportunities.
        </p>
        <form
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
          onSubmit={handleNewsletterSubmit}
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            style={{
              padding: "12px 20px",
              borderRadius: "5px",
              border: "2px solid #6fa876",
              fontSize: "1rem",
              minWidth: "250px",
              backgroundColor: "#f5f5dc",
              color: "#2d5016",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 30px",
              backgroundColor: "#6fa876",
              color: "#f5f5dc",
              border: "2px solid #6fa876",
              borderRadius: "5px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#8bc34a";
              e.currentTarget.style.borderColor = "#8bc34a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#6fa876";
              e.currentTarget.style.borderColor = "#6fa876";
            }}
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Bottom Section */}
      <div
        style={{
          borderTop: "1px solid rgba(245, 245, 220, 0.3)",
          paddingTop: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          {/* Legal Links */}
          <div>
            <h5
              style={{
                fontSize: "0.9rem",
                marginBottom: "12px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Legal
            </h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {legalLinks.map((link, index) => renderLink(link, index))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5
              style={{
                fontSize: "0.9rem",
                marginBottom: "12px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Resources
            </h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {resourceLinks.map((link, index) => renderLink(link, index))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5
              style={{
                fontSize: "0.9rem",
                marginBottom: "12px",
                color: "#d4af37",
                fontWeight: "bold",
              }}
            >
              Support
            </h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {supportLinks.map((link, index) => renderLink(link, index))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            textAlign: "center",
            color: "#e8dcc8",
            paddingTop: "20px",
            borderTop: "1px solid rgba(245, 245, 220, 0.2)",
          }}
        >
          <p style={{ marginBottom: "8px", fontSize: "0.95rem" }}>
            © 2026 Rihlah Initiative Foundation. All rights reserved.
          </p>
          <p style={{ marginBottom: "8px", fontSize: "0.95rem" }}>
            🌍 Transforming Lives Through Compassion and faith.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;